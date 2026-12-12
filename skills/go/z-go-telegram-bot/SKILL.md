---
name: z-go-telegram-bot
description: "Implement Telegram Bot API calls in Go. Use for MarkdownV2, Mini App initData, webhook validation, or Stars payments."
---

# Telegram Bot API Client

Use the project's client if it supports the required Bot API methods. Otherwise implement the missing methods behind a narrow Go interface. Keep the bot token in the infrastructure client.

## Client

Use a dedicated [Bot API](https://core.telegram.org/bots/api#making-requests) client with a plain transport.
Telegram puts the token in the URL path. Automatic HTTP tracing can capture it in `url.full` even on success.
Exclude these requests before instrumentation. Record manual spans with only the fixed method, status and duration.
Check proxy logs and transport hooks too. See [[z-go-http-client]].

```go
type Bot struct {
	token  string
	client *http.Client
}

func NewBot(token string, transport *http.Transport, timeout time.Duration) (*Bot, error) {
	if token == "" || transport == nil || timeout <= 0 {
		return nil, errors.New("invalid Telegram client configuration")
	}
	client := &http.Client{
		Transport: transport,
		Timeout:   timeout,
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}
	return &Bot{token: token, client: client}, nil
}
```

Remove the URL from transport and request-construction error messages. Preserve the cause for `errors.Is` and `errors.As`.
Log only the sanitized message. Keep the wrapped cause out of logs and span events. `URL.Redacted` only masks userinfo passwords.

```go
type transportError struct {
    message string
    cause   error
}

func (e *transportError) Error() string { return e.message }
func (e *transportError) Unwrap() error { return e.cause }

func safeTransportError(err error) error {
    var ue *url.Error
    if errors.As(err, &ue) {
        err = ue.Err
    }
    return &transportError{message: "telegram transport failed", cause: err}
}
```

Use a synthetic token to test success, redirects, API rejection, transport failure and URL-parse failure.
Assert the token never appears in returned messages, logs, exported spans, events or metric labels.

### JSON requests

Keep method names under application control. Reject redirects. Avoid replaying an ambiguous send unless the server guarantees deduplication.
Choose the response byte limit from the expected API payload. The example uses 1 MiB.
Use a shared decoder when multiple methods need the same size, status and redaction rules.

```go
func call[T any](ctx context.Context, b *Bot, method string, body any) (T, error) {
	var zero T
	encoded, err := json.Marshal(body)
	if err != nil {
		return zero, fmt.Errorf("%s: marshal: %w", method, err)
	}
	u := "https://api.telegram.org/bot" + b.token + "/" + method
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, u, bytes.NewReader(encoded))
	if err != nil {
		return zero, fmt.Errorf("%s: new request: %w", method, safeTransportError(err))
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := b.client.Do(req)
	if err != nil {
		return zero, fmt.Errorf("%s: %w", method, safeTransportError(err))
	}
	defer func() { _ = resp.Body.Close() }()
	var envelope struct {
		OK          bool   `json:"ok"`
		Result      T      `json:"result"`
		ErrorCode   int    `json:"error_code"`
	}
	const maxBytes = 1 << 20
	data, err := io.ReadAll(io.LimitReader(resp.Body, maxBytes+1))
	if err != nil {
		return zero, fmt.Errorf("%s: read: %w", method, safeTransportError(err))
	}
	if len(data) > maxBytes {
		return zero, fmt.Errorf("%s: response too large", method)
	}
	if err := json.Unmarshal(data, &envelope); err != nil {
		return zero, fmt.Errorf("%s: decode: %w", method, err)
	}
	if resp.StatusCode != http.StatusOK || !envelope.OK {
		return zero, fmt.Errorf("%s: HTTP %d, Telegram error %d", method, resp.StatusCode, envelope.ErrorCode)
	}
	return envelope.Result, nil
}
```

For methods without a meaningful result, use `call[json.RawMessage]`. Discard the result after checking the error.

## Common methods

For [sendPhoto](https://core.telegram.org/bots/api#sendphoto), send a file ID or URL as a JSON string.
Upload new bytes with `multipart/form-data` and a `photo` file part. Use the same response limits and error policy.
Test both content types, an oversized response and a transport error containing the token.

```go
func (b *Bot) SendMessage(ctx context.Context, chatID int64, text, parseMode string) error {
	_, err := call[json.RawMessage](ctx, b, "sendMessage", map[string]any{
		"chat_id": chatID,
		"text": text,
		"parse_mode": parseMode,
	})
	return err
}

func (b *Bot) AnswerCallbackQuery(ctx context.Context, queryID, text string, showAlert bool) error {
	_, err := call[json.RawMessage](ctx, b, "answerCallbackQuery", map[string]any{
		"callback_query_id": queryID,
		"text":              text,
		"show_alert":        showAlert,
	})
	return err
}
```

## Dev mode / no-op

Select a no-op client only in an explicit development mode. Reject a missing token when the service must deliver messages.

```go
type NoopBot struct{ log *slog.Logger }

func (n *NoopBot) SendMessage(_ context.Context, _ int64, _, _ string) error {
	n.log.Debug("noop send message")
	return nil
}
```

Check the bot configuration when the service starts.

## MarkdownV2 escaping

Backslash-escape each reserved MarkdownV2 character outside
formatting contexts:

```
_ * [ ] ( ) ~ ` > # + - = | { } . !
```

An escape helper walks the string rune by rune, prefixing reserved characters
with a backslash:

```go
const mdv2Reserved = "_*[]()~`>#+-=|{}.!"

func EscapeMarkdownV2(s string) string {
	var b strings.Builder
	for _, r := range s {
		if r == '\\' || strings.ContainsRune(mdv2Reserved, r) {
			b.WriteByte('\\')
		}
		b.WriteRune(r)
	}
	return b.String()
}
```

Escape dynamic values in ordinary MarkdownV2 text with `EscapeMarkdownV2`. Keep template markup separate. Apply the rules for each context to code blocks and link destinations.

## Webhook security

### Secret-token header

Set a secret token when registering the webhook with `setWebhook`. Check it
before processing the body:

```go
func validateWebhookSecret(r *http.Request, expected string) bool {
	got := r.Header.Get("X-Telegram-Bot-Api-Secret-Token")
	return expected != "" && subtle.ConstantTimeCompare([]byte(got), []byte(expected)) == 1
}
```

`subtle.ConstantTimeCompare` compares equal-length inputs in constant time. Use `hmac.Equal` for the HMAC below. See [[z-go-security]].

### Mini App initData

Telegram Mini Apps pass `initData` as a URL-encoded query string. Check the
HMAC-SHA256 signature before trusting any field in it:

```go
func ValidateInitData(initData, botToken string, maxAge time.Duration, now time.Time) error {
	vals, err := url.ParseQuery(initData)
	if err != nil {
		return fmt.Errorf("parse initData: %w", err)
	}
	for _, values := range vals {
		if len(values) != 1 {
			return errors.New("initData: repeated field")
		}
	}
	hash := vals.Get("hash")
	vals.Del("hash")

	pairs := make([]string, 0, len(vals))
	for k, vs := range vals {
		pairs = append(pairs, k+"="+vs[0])
	}
	sort.Strings(pairs)
	dataCheck := strings.Join(pairs, "\n")

	secretKey := deriveInitDataKey(botToken)
	mac := hmac.New(sha256.New, secretKey)
	mac.Write([]byte(dataCheck))
	expected := mac.Sum(nil)

	got, err := hex.DecodeString(hash)
	if err != nil {
		return fmt.Errorf("decode hash: %w", err)
	}
	if !hmac.Equal(expected, got) {
		return errors.New("initData: invalid signature")
	}

	authDate, err := strconv.ParseInt(vals.Get("auth_date"), 10, 64)
	if err != nil {
		return fmt.Errorf("parse auth_date: %w", err)
	}
	issued := time.Unix(authDate, 0)
	if maxAge <= 0 || issued.After(now) || now.Sub(issued) > maxAge {
		return errors.New("initData: invalid age")
	}
	return nil
}

func deriveInitDataKey(botToken string) []byte {
	mac := hmac.New(sha256.New, []byte("WebAppData"))
	mac.Write([]byte(botToken))
	return mac.Sum(nil)
}
```

Derive the HMAC key with `HMAC-SHA256("WebAppData", botToken)`. Check each request at the transport boundary.

## Telegram Stars and payments

See [Stars requests and refunds](references/stars.md) for invoice, checkout and refund examples.
Answer pre-checkout within 10 seconds. Fulfill only after verifying the successful payment against the stored order.
Record the charge ID atomically with fulfillment or a durable handoff. Reconcile uncertain external outcomes before retrying.

## Do not

- Use ordinary string equality for secret checks.
- Supply a payment-provider token for Stars. Follow the [sendInvoice parameters](https://core.telegram.org/bots/api#sendinvoice).
- Embed dynamic values in MarkdownV2 text without `EscapeMarkdownV2`.
- Call `context.Background()` inside bot methods — propagate `ctx` from the caller.
- Skip `defer resp.Body.Close()` — leaks the HTTP connection.
- Skip `auth_date` expiry check — initData without an age gate is replayable indefinitely.
- Log message bodies, bot tokens, or Mini App initData.

## Verification

Test the webhook with valid and invalid secrets. Reject repeated initData fields, expired signatures, and future timestamps. Replay a successful payment and check a single delivery.

```sh

timeout 5m go test -parallel 4 -p 2 -race -timeout 5m ./internal/infra/telegram/...
```

## See also

- [[z-go-security]] — constant-time comparison, TLS config, general request hardening
- [[z-go-env-v11]] — loading bot token and webhook secret from environment
- [[z-ts-telegram-mini-app]] — the client side: SDK choice, initData retrieval, viewport/theme handling
- [[z-go-context]] — context propagation through bot method calls

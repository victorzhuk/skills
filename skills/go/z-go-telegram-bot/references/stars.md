# Telegram Stars payments

Use the JSON helper from [[z-go-telegram-bot]]. Send exactly one price for a Stars invoice.
Stars use currency code `"XTR"` and an empty `provider_token`:

```go
type LabeledPrice struct {
	Label  string `json:"label"`
	Amount int    `json:"amount"` // in Stars (smallest unit for XTR)
}

func (b *Bot) CreateInvoiceLink(
	ctx context.Context,
	title, description, payload string,
	prices []LabeledPrice,
) (string, error) {
	return call[string](ctx, b, "createInvoiceLink", map[string]any{
		"title":          title,
		"description":    description,
		"payload":        payload,
		"provider_token": "", // Stars use no payment-provider token
		"currency":       "XTR",
		"prices":         prices,
	})
}

func (b *Bot) AnswerPreCheckoutQuery(ctx context.Context, queryID string, ok bool, errMsg string) error {
	body := map[string]any{
		"pre_checkout_query_id": queryID,
		"ok":                    ok,
	}
	if !ok {
		body["error_message"] = errMsg
	}
	_, err := call[json.RawMessage](ctx, b, "answerPreCheckoutQuery", body)
	return err
}

func (b *Bot) RefundStarPayment(ctx context.Context, userID int64, chargeID string) error {
	_, err := call[json.RawMessage](ctx, b, "refundStarPayment", map[string]any{
		"user_id":                    userID,
		"telegram_payment_charge_id": chargeID,
	})
	return err
}
```

Answer `pre_checkout_query` within 10 seconds. Before fulfillment, check the amount, currency, and invoice payload in `successful_payment`. Record `telegram_payment_charge_id` so repeated updates cannot deliver the order twice. Use this ID for a Stars refund. [Stars payment flow](https://core.telegram.org/bots/payments-stars)

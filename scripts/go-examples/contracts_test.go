package examples

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
	"time"
)

type Plan struct{ ID string }

func TestDecodePlan(t *testing.T) {
	for _, data := range []string{"null", " null\n", "{", `{"ID":1}`} {
		if p := decodePlan([]byte(data)); p != nil {
			t.Errorf("expected cache miss for %q, got %+v", data, p)
		}
	}
	if p := decodePlan([]byte(`{"ID":"a"}`)); p == nil || p.ID != "a" {
		t.Fatalf("valid plan lost: %+v", p)
	}
}

// Adapters for the context propagation example.
type OrderService struct{ db *sql.DB }
type Order struct{ ID int }

const query = "INSERT INTO orders (id) VALUES ($1)"

func TestUpstreamPauses(t *testing.T) {
	for _, major := range []int{1, 2} {
		t.Run(fmt.Sprintf("HTTP%d", major), func(t *testing.T) {
			const budget = 100 * time.Millisecond
			srv := httptest.NewUnstartedServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				err := streamToClient(r.Context(), w, budget, func(send func(event) error) error {
					for _, data := range []string{"a", "b"} {
						time.Sleep(2 * budget)
						if err := send(event{"token", data}); err != nil {
							return err
						}
					}
					return nil
				})
				if err != nil {
					t.Error(err)
				}
			}))
			srv.EnableHTTP2 = major == 2
			srv.StartTLS()
			defer srv.Close()

			client := srv.Client()
			client.Timeout = 3 * time.Second
			resp, err := client.Get(srv.URL)
			if err != nil {
				t.Fatal(err)
			}
			defer resp.Body.Close()
			body, err := io.ReadAll(resp.Body)
			const want = "event: token\ndata: \"a\"\n\nevent: token\ndata: \"b\"\n\n"
			if err != nil || resp.ProtoMajor != major || string(body) != want {
				t.Fatalf("%s body %q, err %v", resp.Proto, body, err)
			}
		})
	}
}

type roundTrip func(*http.Request) (*http.Response, error)

func (fn roundTrip) RoundTrip(req *http.Request) (*http.Response, error) { return fn(req) }

type stalledWriter struct {
	*httptest.ResponseRecorder
	deadline time.Time
}

func (w *stalledWriter) SetWriteDeadline(d time.Time) error {
	w.deadline = d
	return nil
}

func (w *stalledWriter) Write([]byte) (int, error) {
	if w.deadline.IsZero() {
		return 0, errors.New("unbounded write")
	}
	return 0, context.DeadlineExceeded
}

func TestWriteFailure(t *testing.T) {
	w := &stalledWriter{ResponseRecorder: httptest.NewRecorder()}
	err := streamToClient(context.Background(), w, time.Second, func(send func(event) error) error {
		if !w.Flushed || !w.deadline.IsZero() {
			t.Fatal("expected flushed headers and no deadline during generation")
		}
		return send(event{"token", "a"})
	})
	if !errors.Is(err, context.DeadlineExceeded) {
		t.Fatalf("expected write timeout, got %v", err)
	}
}

func TestUnsupportedWriter(t *testing.T) {
	err := streamToClient(context.Background(), httptest.NewRecorder(), time.Second, func(func(event) error) error {
		t.Fatal("started generation without deadline support")
		return nil
	})
	if !errors.Is(err, http.ErrNotSupported) {
		t.Fatalf("expected unsupported deadline, got %v", err)
	}
}

func TestBotTransport(t *testing.T) {
	const marker = "synthetic-token"
	tr := &http.Transport{}
	bot, err := NewBot(marker, tr, time.Second)
	if err != nil {
		t.Fatal(err)
	}
	if bot.client.Transport != tr {
		t.Fatal("bot transport must bypass automatic URL tracing")
	}
	for _, status := range []int{200, 302, 403, 0} {
		attempts := 0
		bot.client.Transport = roundTrip(func(req *http.Request) (*http.Response, error) {
			attempts++
			if attempts > 1 {
				t.Fatal("unexpected second request")
			}
			if status == 0 {
				return nil, errors.New(req.URL.String())
			}
			return &http.Response{
				StatusCode: status,
				Header:     http.Header{"Location": {"https://example.invalid/"}},
				Body:       io.NopCloser(strings.NewReader(`{"ok":true,"result":42}`)),
			}, nil
		})
		got, err := call[int](context.Background(), bot, "getMe", nil)
		if status == 200 {
			if err != nil || got != 42 {
				t.Fatalf("success: got %d, err %v", got, err)
			}
		} else if err == nil || strings.Contains(err.Error(), marker) {
			t.Errorf("status %d: missing or unsanitized error", status)
		}
	}
}

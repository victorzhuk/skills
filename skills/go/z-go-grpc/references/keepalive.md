# gRPC keepalive

Inspect the pinned grpc-go [client and server settings](https://pkg.go.dev/google.golang.org/grpc/keepalive).
Record the intermediary idle timeout and the server's minimum permitted ping interval.
Check whether both sides permit pings without active streams.

- For an idle disconnect, compare the disconnect interval with each intermediary's timeout.
- For a GOAWAY with too many pings, compare the actual client cadence with the server policy.
- Change the interval only if the server allows it and the resulting traffic is acceptable.

Test an idle connection and a long-running stream past the original failure interval.
Verify reconnection, cancellation and bounded ping traffic. Restore the earlier settings if the change increases disconnects.

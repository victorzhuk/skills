---
name: z-qa-api
description: "Test API journeys through a running service. Use for REST contracts, authentication, Go handlers, or dependency fixtures. See [[z-bdd]] for acceptance and [[z-qa-browser]] for browser journeys."
---

# API testing

Discover the service's test runner and existing contract-test style. Verify shell, write (when editing tests), container daemon, `curl`/`jq`, and target reachability before running integration or live checks; report missing required dependencies as `BLOCKED`. Use [[z-bdd]] for acceptance through the running service's public protocol.
Exercise real application wiring and required dependencies. A health response alone does not prove a business journey.
Add handler or dependency integration tests only for named residual risks per [[z-testing-strategy]]. Preserve existing tests.

## Handler contracts

Use `net/http/httptest` with the repository's assertion library. Check status, relevant headers, response shape, and caller-visible error behavior.

Cover authentication and resource authorization separately. A 200 response alone does not establish correct data or permissions.

Use `httptest.NewServer` when the network/client interaction is part of the contract. A recorder proves handler behavior without a network hop.

## Integration setup

Inspect existing fixtures, build tags, and wrappers before adding testcontainers, compose, or another mechanism. Match the database version and migration path used by the project.

If the project uses short-mode guards, put one in each integration entry point before accessing its fixture:

```go
func TestIntegrationStore(t *testing.T) {
    if testing.Short() {
        t.Skip("requires database")
    }

    // Create the existing fixture and exercise its public contract here.
}
```

`TestIntegration` naming alone does not skip tests. A `TestMain` branch that calls `m.Run()` still executes selected tests. If the project omits shared setup in short mode, verify that each dependent test skips before accessing its fixture.

- Bound dependency startup and connection attempts.
- Check container startup, connection-string, migration, pool-creation, and readiness errors.
- Register cleanup immediately after each successful allocation. Close clients before terminating containers.
- Isolate records or transactions across tests. Check that one test can modify its records without affecting another.
- Keep Ryuk enabled by default. Disable it only for a documented CI limitation with an alternative cleanup mechanism.
- Run short mode without external services. Then run the actual integration target with its dependencies; never accept `-short` skips as integration proof when required dependencies are `BLOCKED`.

## Live smoke checks

Select the intended test service. Use its established HTTP client, test credentials, and controlled fixtures.

Use [check-health.sh](scripts/check-health.sh) only for HTTP 200 and one JSON object with `status` equal to `"ok"`.
Set `HEALTH_URL` to the verified endpoint. From the skill directory, run the probe with Bash, curl 8.4+ and jq.

```bash
scripts/check-health.sh "$HEALTH_URL"
```

The probe allows one second to connect, two seconds total and 64 KiB for the response.
Older curl versions can ignore [the size limit](https://curl.se/docs/manpage.html#--max-filesize) when the server omits the content length.
Keep the raw body in a private temporary file. Bash command substitution can silently drop NUL bytes.
Check the HTTP status separately. Reject redirects, malformed bodies, empty input and extra JSON documents.

Use an adopted declarative tool such as Hurl when appropriate. Keep working repository tests when replacement alone would introduce a new tool.

## Do not

- Count an unexpected status as a pass. Assert the error response specified for each rejection case.
- Ignore errors during fixture setup.
- Disable cleanup globally to hide a container startup failure.
- Copy real tokens, credentials, or sensitive responses into committed fixtures.
- Assume all Go services provision dependencies in the same way.

## Check the results

Run the repository's bounded handler and integration targets. Exercise an unexpected status, invalid body, unauthorized request, and unavailable dependency. Assert the expected result in each case. Report scope and mark missing required external checks as `BLOCKED`.

[TestMain](https://pkg.go.dev/testing#hdr-Main), [Testcontainers cleanup](https://golang.testcontainers.org/features/garbage_collector/).

See [[z-go-testing]], [[z-testing-strategy]], [[z-qa-debugger]], [[z-qa-browser]], [[z-qa-performance]].

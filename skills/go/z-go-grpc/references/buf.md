# Buf configuration

`buf.yaml` (v2) declares the module and the lint/breaking policy:

```yaml
version: v2
modules:
  - path: proto
lint:
  use:
    - STANDARD
breaking:
  use:
    - FILE
```

Use `STANDARD` for Buf's default lint rules. Select the breaking category from the public contract. `FILE` and `PACKAGE` protect generated source at different scopes. `WIRE_JSON` and `WIRE` cover encoding compatibility. See [Buf breaking rules](https://buf.build/docs/breaking/rules/).

`buf.gen.yaml` (v2) wires plugins under `local:` — a plain `$PATH` lookup for a
`protoc-gen-*` binary. Pin the installed plugin version the same way in dev and
CI (a pinned `go install pkg@version`, not a floating `@latest`), same discipline
as any other codegen dependency:

```yaml
version: v2
clean: true
plugins:
  - local: protoc-gen-go
    out: gen/go
    opt: paths=source_relative
  - local: protoc-gen-go-grpc
    out: gen/go
    opt: paths=source_relative
inputs:
  - directory: proto
```

`remote:` swaps that `$PATH` lookup for a BSR-hosted plugin, pinned by tag
instead of `go install`:

```yaml
version: v2
clean: true
plugins:
  - remote: buf.build/protocolbuffers/go:v1.36.11
    out: gen/go
    opt: paths=source_relative
inputs:
  - directory: proto
```

Use a remote plugin when the build must run without a local plugin executable. Generation then depends on the Buf Schema Registry.

Replace the example baseline with the project's target branch before comparing changes.

```sh
buf lint
buf breaking --against '.git#branch=master'
```

`bufbuild/buf-action` runs build+lint+format+breaking in one GitHub Actions job and
annotates the PR — prefer it over the older split `buf-lint-action`/`buf-breaking-action`.

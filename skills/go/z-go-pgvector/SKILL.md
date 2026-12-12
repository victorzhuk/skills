---
name: z-go-pgvector
description: "Store embeddings and query pgvector from Go. Use for vector parameters, distance operators, exact search, HNSW, and IVFFlat. See [[z-go-database]] for database access."
---

# pgvector similarity search in Go

pgvector is a PostgreSQL extension that adds a `vector` type and distance
operators for ANN search. `github.com/pgvector/pgvector-go` wraps a `[]float32`
in a `pgvector.Vector` that pgx sends as a regular query parameter — no ORM,
no manual text encoding. Register the types on each connection with `pgxvec.RegisterTypes`.

## Extension and column

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE items (
    id      bigserial PRIMARY KEY,
    content text      NOT NULL,
    embedding vector(1536) CHECK (vector_norm(embedding) > 0)
);
```

Check the model and dimension at each write and query. Plan a migration when existing vectors use a different dimension or model.
This schema allows missing embeddings during backfill. Exclude them before scanning distance into `float64`.
For cosine distance, reject zero vectors at ingestion and before querying. [Index eligibility](https://github.com/pgvector/pgvector#troubleshooting)

## Encoding []float32 for a query

Primary: `github.com/pgvector/pgvector-go` wraps a `[]float32` in a `pgvector.Vector`
that pgx sends as a query parameter directly — no manual casting.

```go
import (
    "github.com/jackc/pgx/v5"
    "github.com/jackc/pgx/v5/pgxpool"
    "github.com/pgvector/pgvector-go"
    pgxvec "github.com/pgvector/pgvector-go/pgx"
)

cfg, err := pgxpool.ParseConfig(dsn)
if err != nil {
    return nil, fmt.Errorf("parse pool config: %w", err)
}
cfg.AfterConnect = func(ctx context.Context, conn *pgx.Conn) error {
    return pgxvec.RegisterTypes(ctx, conn)
}
pool, err := pgxpool.NewWithConfig(ctx, cfg)
```

`pgxvec.RegisterTypes` in `AfterConnect` runs once per pooled connection. After
that, every SQL site passes `pgvector.NewVector(vec)` as a plain `$n` parameter:

```go
_, err = pool.Exec(ctx,
    "INSERT INTO items (content, embedding) VALUES ($1, $2)",
    content, pgvector.NewVector(embedding))
```

Fallback: skip the dependency and encode the vector as a Postgres text literal
yourself, cast with `::vector` at the call site:

```go
func toVectorLiteral(v []float32) string {
    parts := make([]string, len(v))
    for i, f := range v {
        parts[i] = fmt.Sprintf("%g", f)
    }
    return "[" + strings.Join(parts, ",") + "]"
}
```

```go
_, err = pool.Exec(ctx,
    "INSERT INTO items (content, embedding) VALUES ($1, $2::vector)",
    content, toVectorLiteral(embedding))
```

## Distance operators

| Operator | Distance | Notes |
|---|---|---|
| `<->` | L2 (Euclidean) | Euclidean distance between vectors |
| `<=>` | cosine | use when vector magnitude is not meaningful |
| `<#>` | inner product | multiply by -1 to get similarity |

Choose the index operator class for the query's distance
operator (see Index trade-off below).

## k-nearest-neighbour query

```sql
SELECT id, content,
       embedding <=> $1 AS distance
FROM items
WHERE embedding IS NOT NULL
ORDER BY distance
LIMIT $2
```

```go
type Result struct {
    ID       int64
    Content  string
    Distance float64
}

func Search(ctx context.Context, db *pgxpool.Pool, embedding []float32, k int) ([]Result, error) {
    rows, err := db.Query(ctx,
        `SELECT id, content, embedding <=> $1 AS distance
         FROM items
         WHERE embedding IS NOT NULL
         ORDER BY distance
         LIMIT $2`,
        pgvector.NewVector(embedding), k)
    if err != nil {
        return nil, fmt.Errorf("vector search: %w", err)
    }
    defer rows.Close()

    var out []Result
    for rows.Next() {
        var r Result
        if err := rows.Scan(&r.ID, &r.Content, &r.Distance); err != nil {
            return nil, fmt.Errorf("scan: %w", err)
        }
        out = append(out, r)
    }
    return out, rows.Err()
}
```

Apply the required distance threshold in SQL or after retrieval. Filtering a limited candidate set can return fewer than k results.

```go
const maxDistance = 0.35

var filtered []Result
for _, r := range results {
    if r.Distance <= maxDistance {
        filtered = append(filtered, r)
    }
}
```

## Embedder interface

Define the embedder on the consumer side (use-case or repository package),
not in the infra package:

```go
type Embedder interface {
    Embed(ctx context.Context, text string) ([]float32, error)
}
```

Check dimensionality at the infra boundary before returning:

```go
if len(vec) != cfg.Dim {
    return nil, fmt.Errorf("embed: got %d dims, want %d", len(vec), cfg.Dim)
}
```

Use the configured embedding provider. Require credentials only when the selected provider needs them.

## Index trade-off

| | Exact scan | ivfflat | hnsw |
|---|---|---|---|
| Index | none | `CREATE INDEX … USING ivfflat` | `CREATE INDEX … USING hnsw` |
| Build time | — | fast | slow (memory-intensive) |
| Search cost | Scan all candidates | Varies with list and probe counts | Varies with graph and search settings |
| Recall | Exact baseline | Compare recall while tuning lists and probes | Compare recall while tuning construction and `ef_search` |
| When to add | meets measured latency | representative recall/latency justifies the index | representative recall/latency/memory justifies the index |

Measure exact search first. Add an approximate index when representative latency and recall meet the product contract.

```sql
-- IVFFlat: choose lists and probes from table size and measured recall.
CREATE INDEX ON items USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- hnsw: higher m = better recall, more memory
CREATE INDEX ON items USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);
```

The operator class (`vector_cosine_ops`, `vector_l2_ops`, `vector_ip_ops`)
determines which query distance operator the index supports. Check that the selected pair matches.

## Do not

- Skip `pgxvec.RegisterTypes` in `AfterConnect` when using pgvector-go — without
  it pgx has no codec for `pgvector.Vector` and the query fails to encode.
- Forget the `::vector` cast on the hand-rolled text-literal fallback — Postgres
  can't infer the column type from a bare string parameter.
- Change the vector column dimension without re-embedding all rows and running
  a migration.
- Assume a distance filter disables ANN indexing. Keep the distance operator in the ordering and inspect the actual plan.
- Expect a mismatched operator class to accelerate a query. Match the index to the metric and measure recall against exact results.

See [pgvector filtering](https://github.com/pgvector/pgvector#filtering) for iterative scans and version-specific requirements.

## Verification

Compare exact and indexed search during backfill. With fewer than k valid rows, require only populated vectors and finite distances.

```sh
# extension present
psql -c "SELECT extversion FROM pg_extension WHERE extname = 'vector';"

# column type and dimension
psql -c "\d+ items"

# inspect the actual query with a nonzero vector matching the column dimension
# compare ANN recall against exact search on representative data

timeout 5m go test -parallel 4 -p 2 -short -race -timeout 5m ./internal/repository/...
```

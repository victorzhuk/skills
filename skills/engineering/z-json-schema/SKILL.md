---
name: z-json-schema
description: "Write and evolve JSON Schema contracts. Select the dialect, resolve references, configure the validator, and test compatibility. Use [[z-schema-org]] for web entity markup."
---

# JSON Schema contracts

Select the dialect and validator before writing constraints. Test which data the configured validator accepts.

## Establish the contract

- Inspect existing schemas, validators, generator inputs, and producer and consumer versions.
- Keep the project’s dialect unless the change requires migration. For new contracts, prefer Draft 2020-12 when all consumers support it.
- Declare `$schema` explicitly. Use `https://json-schema.org/draft/2020-12/schema` for Draft 2020-12.
- In Draft 2020-12, use `$id` for schema identity and `$defs` for reusable definitions.
- Preserve older dialect keywords where required, including Draft 4 `id` and Draft 7 `definitions`.
- Resolve relative `$ref` values against the applicable base URI. Verify every reference resolves in the deployed environment.
- Distinguish standalone JSON Schema from a host specification's dialect, including OpenAPI Schema Objects.
- Identify the OpenAPI version before selecting schema semantics. OpenAPI 3.1 uses a dialect based on Draft 2020-12. OpenAPI 3.0 uses different schema semantics.

## Express constraints deliberately

| Requirement | Rule |
|---|---|
| Object shape | Declare `type: "object"`. `properties` alone does not require an object. |
| Required field | List it in `required`. Declaring a property does not require its presence. |
| Nullable field | Include `"null"` in the allowed types. Missing and null are different cases. |
| Unknown fields | Choose an explicit compatibility policy before closing the object. |
| Simple closed object | Put `additionalProperties: false` in the schema object that declares the properties. |
| Closed composition | Consider `unevaluatedProperties: false` with a supporting dialect and validator. |
| Alternatives | Use `anyOf` for one or more matching branches, `oneOf` for exactly one. |
| Combined constraints | Use `allOf` for intersection. It does not merge objects or override constraints. |
| Homogeneous array | Use `items` with one schema. |
| Tuple in Draft 2020-12 | Use `prefixItems`, then `items` for remaining elements. Specify length constraints separately. |

`additionalProperties: false` in a base schema rejects undeclared extensions even when another `allOf` branch declares them. Exercise an extended instance against the composed schema.
Test conditional schemas when the discriminator is absent. Include `required` in `if` when its presence controls the branch.

## Control validator behavior

- Verify whether the validator enforces `format`. Draft 2020-12 separates format annotations from assertions.
- Treat `default`, `examples`, and `description` as annotations, not automatic data mutation or validation rules.
- Keep coercion, default insertion, and removal of unknown fields disabled unless the contract explicitly requires them.
- Prefer pinned local resources for external schemas. Check that resolving an untrusted `$ref` cannot initiate an arbitrary fetch.
- Bound validation work for untrusted schemas and large inputs. Review regular expressions for excessive runtime.

## Evolve the contract

- Name the compatibility direction: old data with a new reader, or new data with an old reader.
- Assess added required fields, narrowed enums, stricter bounds, and changed unknown-field policies against that direction.
- Test old and new fixtures against both schema versions. Include boundary values affected by changed constraints. Report which combinations pass; passing samples do not establish compatibility for all valid inputs.

## Do not

- Confuse JSON Schema with Schema.org vocabulary or database migrations.
- Assume generated language types enforce runtime constraints.
- Rely on a keyword that the production validator ignores.
- Maintain a second handwritten schema when the repository already generates its contract from an authoritative source.

## Verify

1. Run meta-schema validation for the selected dialect.
2. Compile it with the exact production validator and options.
3. Exercise valid data, missing required fields, nulls, wrong types, unknown fields, and boundary values.
4. Exercise ambiguous alternatives, unresolved references, and each conditional branch when used.
5. Verify invalid formats fail when the contract requires format enforcement.
6. Run through the repository's bounded test wrapper. Report the dialect, validator configuration, and compatibility results.

## References

- [Draft 2020-12 core](https://json-schema.org/draft/2020-12/json-schema-core)
- [Draft 2020-12 validation](https://json-schema.org/draft/2020-12/json-schema-validation)
- [Objects and composition boundaries](https://json-schema.org/understanding-json-schema/reference/object)
- [Boolean schema composition](https://json-schema.org/understanding-json-schema/reference/combining)
- [OpenAPI 3.1 Schema Object](https://spec.openapis.org/oas/v3.1.1.html#schema-object)

Use [[z-go-api-design]] for HTTP contracts and [[z-schema-org]] for web entity markup.

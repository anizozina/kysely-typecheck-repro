# Kysely type-check performance reproduction

A standalone comparison of TypeScript's type instantiations for a long Kysely query. The query selects 66 columns and contains 60 joins, including joins inside derived tables. It uses a synthetic reporting schema. [Original write-up (Japanese)](https://zenn.dev/dress_code/articles/88b55221eea4e0)

| Variant | Query construction | Result row |
| --- | --- | --- |
| [inferred.ts](inferred.ts) | Typed schema narrowed with `$pickTables` | An explicit `ExportRow` and a `SameRow` check against the inferred result |
| [no-same-row.ts](no-same-row.ts) | The same typed query and `$pickTables` call | The same explicit `ExportRow` |
| [loose.ts](loose.ts) | Query built with `Kysely<any>` | The same explicit `ExportRow`, provided by an assertion |

## Run

Requires Node.js 22.18 or later. The lockfile pins Kysely 0.29.4 and the Go-based TypeScript 7.0.2 compiler used for the original measurements.

```sh
npm ci
npm run verify:sql
npm run measure
```

`verify:sql` compiles all three variants using Kysely's PostgreSQL dialect components and `DummyDriver`. It asserts that the SQL and all 73 bind parameters match and that the SQL contains 60 joins. No database, credentials, or Prisma setup is required.

`measure` runs the inferred, no-SameRow, and loose variants in that order. Each runs in a fresh compiler process with one checker and incremental compilation disabled. The first two share [typed-query.ts](typed-query.ts) and differ only in the additional row type check. Comparing their `Instantiations` shows the cost of deriving the result type and checking it against `ExportRow`.

Run a single variant with `npm run measure:inferred`, `npm run measure:no-same-row`, or `npm run measure:loose`. To inspect the inferred variant with a trace:

```sh
npm run measure:inferred -- --generateTrace trace-inferred
```

## Benchmark results

In the initial two-variant benchmark, both variants passed type checking in one local run of `npm run measure`. Each compiler run loaded 342 files. The no-SameRow variant was added later and its diagnostics are pending. [Initial benchmark revision](https://github.com/anizozina/kysely-typecheck-repro/tree/71e085a)

| TypeScript diagnostic | Inferred | Loose | Reduction |
| --- | ---: | ---: | ---: |
| Instantiations | 432,429 | 110,145 | 74.5% |
| Check time | 0.132 s | 0.034 s | 74.2% |
| Memory used | 58,394 K | 53,123 K | 9.0% |

These measurements are for the synthetic fixture. The timing comes from a single run. The SQL comparison also passed on Node.js 24.

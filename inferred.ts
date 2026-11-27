import type { ExportRow } from './schema.ts'
import type { buildQuery } from './typed-query.ts'

export { compileReport } from './typed-query.ts'

type SameRow<A, B> = [A] extends [B]
  ? [B] extends [A]
    ? [keyof A] extends [keyof B]
      ? [keyof B] extends [keyof A] ? true : false
      : false
    : false
  : false

type Query = ReturnType<typeof buildQuery>
type InferredRow = Awaited<ReturnType<Query['execute']>>[number]
const rowMatchesQuery: SameRow<InferredRow, ExportRow> = true

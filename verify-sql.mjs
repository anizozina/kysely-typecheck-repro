import assert from 'node:assert/strict'
import {
  DummyDriver,
  Kysely,
  PostgresAdapter,
  PostgresIntrospector,
  PostgresQueryCompiler,
} from 'kysely'
import { compileReport as compileInferred } from './inferred.ts'
import { compileReport as compileLoose } from './loose.ts'
import { compileReport as compileWithoutSameRow } from './no-same-row.ts'

const db = new Kysely({
  dialect: {
    createAdapter: () => new PostgresAdapter(),
    createDriver: () => new DummyDriver(),
    createIntrospector: (db) => new PostgresIntrospector(db),
    createQueryCompiler: () => new PostgresQueryCompiler(),
  },
})

const inferred = compileInferred(db, 17)

for (const compile of [compileWithoutSameRow, compileLoose]) {
  const query = compile(db, 17)
  assert.equal(query.sql, inferred.sql)
  assert.deepEqual(query.parameters, inferred.parameters)
}
assert.equal([...inferred.sql.matchAll(/\bjoin\b/g)].length, 60)
assert.equal(inferred.parameters.length, 73)
assert.equal(inferred.parameters.at(-1), 17)
console.log(`All three variants produce the same PostgreSQL SQL (60 joins, ${inferred.parameters.length} parameters).`)

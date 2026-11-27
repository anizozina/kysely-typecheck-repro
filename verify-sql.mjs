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

const db = new Kysely({
  dialect: {
    createAdapter: () => new PostgresAdapter(),
    createDriver: () => new DummyDriver(),
    createIntrospector: (db) => new PostgresIntrospector(db),
    createQueryCompiler: () => new PostgresQueryCompiler(),
  },
})

const inferred = compileInferred(db, 17)
const loose = compileLoose(db, 17)

assert.equal(inferred.sql, loose.sql)
assert.deepEqual(inferred.parameters, loose.parameters)
assert.equal([...inferred.sql.matchAll(/\bjoin\b/g)].length, 60)
assert.equal(inferred.parameters.length, 73)
assert.equal(inferred.parameters.at(-1), 17)
console.log(`Same PostgreSQL SQL and parameters (60 joins, ${inferred.parameters.length} parameters).`)

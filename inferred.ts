import type { CompiledQuery, Kysely } from 'kysely'
import type { Database, ExportRow } from './schema.ts'

function buildQuery(kysely: Kysely<Database>, minId: number) {
  const db = kysely.$pickTables<'report' | 'entry' | 'entry_kind' | 'entry_flag' | 'entry_source'>()
  return db
    .selectFrom('report')
    .leftJoin('entry as direct_01', (join) =>
      join
        .onRef('direct_01.report_id', '=', 'report.id')
        .on('direct_01.slot', '=', 1)
        .on('direct_01.active', '=', true)
    )
    .leftJoin('entry as direct_02', (join) =>
      join
        .onRef('direct_02.report_id', '=', 'report.id')
        .on('direct_02.slot', '=', 2)
        .on('direct_02.active', '=', true)
    )
    .leftJoin('entry as direct_03', (join) =>
      join
        .onRef('direct_03.report_id', '=', 'report.id')
        .on('direct_03.slot', '=', 3)
        .on('direct_03.active', '=', true)
    )
    .leftJoin('entry as direct_04', (join) =>
      join
        .onRef('direct_04.report_id', '=', 'report.id')
        .on('direct_04.slot', '=', 4)
        .on('direct_04.active', '=', true)
    )
    .leftJoin('entry as direct_05', (join) =>
      join
        .onRef('direct_05.report_id', '=', 'report.id')
        .on('direct_05.slot', '=', 5)
        .on('direct_05.active', '=', true)
    )
    .leftJoin('entry as direct_06', (join) =>
      join
        .onRef('direct_06.report_id', '=', 'report.id')
        .on('direct_06.slot', '=', 6)
        .on('direct_06.active', '=', true)
    )
    .leftJoin('entry as direct_07', (join) =>
      join
        .onRef('direct_07.report_id', '=', 'report.id')
        .on('direct_07.slot', '=', 7)
        .on('direct_07.active', '=', true)
    )
    .leftJoin('entry as direct_08', (join) =>
      join
        .onRef('direct_08.report_id', '=', 'report.id')
        .on('direct_08.slot', '=', 8)
        .on('direct_08.active', '=', true)
    )
    .leftJoin('entry as direct_09', (join) =>
      join
        .onRef('direct_09.report_id', '=', 'report.id')
        .on('direct_09.slot', '=', 9)
        .on('direct_09.active', '=', true)
    )
    .leftJoin('entry as direct_10', (join) =>
      join
        .onRef('direct_10.report_id', '=', 'report.id')
        .on('direct_10.slot', '=', 10)
        .on('direct_10.active', '=', true)
    )
    .leftJoin('entry as direct_11', (join) =>
      join
        .onRef('direct_11.report_id', '=', 'report.id')
        .on('direct_11.slot', '=', 11)
        .on('direct_11.active', '=', true)
    )
    .leftJoin('entry as direct_12', (join) =>
      join
        .onRef('direct_12.report_id', '=', 'report.id')
        .on('direct_12.slot', '=', 12)
        .on('direct_12.active', '=', true)
    )
    .leftJoin('entry as direct_13', (join) =>
      join
        .onRef('direct_13.report_id', '=', 'report.id')
        .on('direct_13.slot', '=', 13)
        .on('direct_13.active', '=', true)
    )
    .leftJoin('entry as direct_14', (join) =>
      join
        .onRef('direct_14.report_id', '=', 'report.id')
        .on('direct_14.slot', '=', 14)
        .on('direct_14.active', '=', true)
    )
    .leftJoin('entry as direct_15', (join) =>
      join
        .onRef('direct_15.report_id', '=', 'report.id')
        .on('direct_15.slot', '=', 15)
        .on('direct_15.active', '=', true)
    )
    .leftJoin('entry as direct_16', (join) =>
      join
        .onRef('direct_16.report_id', '=', 'report.id')
        .on('direct_16.slot', '=', 16)
        .on('direct_16.active', '=', true)
    )
    .leftJoin('entry as direct_17', (join) =>
      join
        .onRef('direct_17.report_id', '=', 'report.id')
        .on('direct_17.slot', '=', 17)
        .on('direct_17.active', '=', true)
    )
    .leftJoin('entry as direct_18', (join) =>
      join
        .onRef('direct_18.report_id', '=', 'report.id')
        .on('direct_18.slot', '=', 18)
        .on('direct_18.active', '=', true)
    )
    .leftJoin('entry as direct_19', (join) =>
      join
        .onRef('direct_19.report_id', '=', 'report.id')
        .on('direct_19.slot', '=', 19)
        .on('direct_19.active', '=', true)
    )
    .leftJoin('entry as direct_20', (join) =>
      join
        .onRef('direct_20.report_id', '=', 'report.id')
        .on('direct_20.slot', '=', 20)
        .on('direct_20.active', '=', true)
    )
    .leftJoin('entry as direct_21', (join) =>
      join
        .onRef('direct_21.report_id', '=', 'report.id')
        .on('direct_21.slot', '=', 21)
        .on('direct_21.active', '=', true)
    )
    .leftJoin('entry as direct_22', (join) =>
      join
        .onRef('direct_22.report_id', '=', 'report.id')
        .on('direct_22.slot', '=', 22)
        .on('direct_22.active', '=', true)
    )
    .leftJoin('entry as direct_23', (join) =>
      join
        .onRef('direct_23.report_id', '=', 'report.id')
        .on('direct_23.slot', '=', 23)
        .on('direct_23.active', '=', true)
    )
    .leftJoin('entry as direct_24', (join) =>
      join
        .onRef('direct_24.report_id', '=', 'report.id')
        .on('direct_24.slot', '=', 24)
        .on('direct_24.active', '=', true)
    )
    .leftJoin('entry as direct_25', (join) =>
      join
        .onRef('direct_25.report_id', '=', 'report.id')
        .on('direct_25.slot', '=', 25)
        .on('direct_25.active', '=', true)
    )
    .leftJoin('entry as direct_26', (join) =>
      join
        .onRef('direct_26.report_id', '=', 'report.id')
        .on('direct_26.slot', '=', 26)
        .on('direct_26.active', '=', true)
    )
    .leftJoin('entry as direct_27', (join) =>
      join
        .onRef('direct_27.report_id', '=', 'report.id')
        .on('direct_27.slot', '=', 27)
        .on('direct_27.active', '=', true)
    )
    .leftJoin('entry as direct_28', (join) =>
      join
        .onRef('direct_28.report_id', '=', 'report.id')
        .on('direct_28.slot', '=', 28)
        .on('direct_28.active', '=', true)
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 29)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_01'),
      'derived_01.report_id',
      'report.id',
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 30)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_02'),
      'derived_02.report_id',
      'report.id',
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 31)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_03'),
      'derived_03.report_id',
      'report.id',
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 32)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_04'),
      'derived_04.report_id',
      'report.id',
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 33)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_05'),
      'derived_05.report_id',
      'report.id',
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 34)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_06'),
      'derived_06.report_id',
      'report.id',
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 35)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_07'),
      'derived_07.report_id',
      'report.id',
    )
    .leftJoin(
      db.selectFrom('entry as detail')
        .innerJoin('entry_kind as kind', 'kind.id', 'detail.kind_id')
        .leftJoin('entry_flag as flag', 'flag.id', 'detail.flag_id')
        .leftJoin('entry_source as source', 'source.id', 'detail.source_id')
        .select(['detail.report_id', 'flag.score'])
        .where('detail.slot', '=', 36)
        .where('kind.code', '=', 'export')
        .where('source.external_id', 'is not', null)
        .as('derived_08'),
      'derived_08.report_id',
      'report.id',
    )
    .select([
      'report.id',
      'report.title',
      'direct_01.label as label_01',
      'direct_01.amount as amount_01',
      'direct_02.label as label_02',
      'direct_02.amount as amount_02',
      'direct_03.label as label_03',
      'direct_03.amount as amount_03',
      'direct_04.label as label_04',
      'direct_04.amount as amount_04',
      'direct_05.label as label_05',
      'direct_05.amount as amount_05',
      'direct_06.label as label_06',
      'direct_06.amount as amount_06',
      'direct_07.label as label_07',
      'direct_07.amount as amount_07',
      'direct_08.label as label_08',
      'direct_08.amount as amount_08',
      'direct_09.label as label_09',
      'direct_09.amount as amount_09',
      'direct_10.label as label_10',
      'direct_10.amount as amount_10',
      'direct_11.label as label_11',
      'direct_11.amount as amount_11',
      'direct_12.label as label_12',
      'direct_12.amount as amount_12',
      'direct_13.label as label_13',
      'direct_13.amount as amount_13',
      'direct_14.label as label_14',
      'direct_14.amount as amount_14',
      'direct_15.label as label_15',
      'direct_15.amount as amount_15',
      'direct_16.label as label_16',
      'direct_16.amount as amount_16',
      'direct_17.label as label_17',
      'direct_17.amount as amount_17',
      'direct_18.label as label_18',
      'direct_18.amount as amount_18',
      'direct_19.label as label_19',
      'direct_19.amount as amount_19',
      'direct_20.label as label_20',
      'direct_20.amount as amount_20',
      'direct_21.label as label_21',
      'direct_21.amount as amount_21',
      'direct_22.label as label_22',
      'direct_22.amount as amount_22',
      'direct_23.label as label_23',
      'direct_23.amount as amount_23',
      'direct_24.label as label_24',
      'direct_24.amount as amount_24',
      'direct_25.label as label_25',
      'direct_25.amount as amount_25',
      'direct_26.label as label_26',
      'direct_26.amount as amount_26',
      'direct_27.label as label_27',
      'direct_27.amount as amount_27',
      'direct_28.label as label_28',
      'direct_28.amount as amount_28',
      'derived_01.score as score_01',
      'derived_02.score as score_02',
      'derived_03.score as score_03',
      'derived_04.score as score_04',
      'derived_05.score as score_05',
      'derived_06.score as score_06',
      'derived_07.score as score_07',
      'derived_08.score as score_08',
    ])
    .where('report.id', '>', minId)
    .orderBy('report.id')
}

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

export function compileReport(kysely: Kysely<Database>, minId: number): CompiledQuery<ExportRow> {
  return buildQuery(kysely, minId).compile()
}

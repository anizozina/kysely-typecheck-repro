export interface Database {
  report: { id: number; title: string }
  entry: {
    id: number
    report_id: number
    slot: number
    label: string
    amount: number
    kind_id: number
    flag_id: number
    source_id: number
    active: boolean
  }
  entry_kind: { id: number; code: string }
  entry_flag: { id: number; score: number }
  entry_source: { id: number; external_id: string }
  account: { id: number; name: string }
}

export interface ExportRow {
  id: number
  title: string
  label_01: string | null
  amount_01: number | null
  label_02: string | null
  amount_02: number | null
  label_03: string | null
  amount_03: number | null
  label_04: string | null
  amount_04: number | null
  label_05: string | null
  amount_05: number | null
  label_06: string | null
  amount_06: number | null
  label_07: string | null
  amount_07: number | null
  label_08: string | null
  amount_08: number | null
  label_09: string | null
  amount_09: number | null
  label_10: string | null
  amount_10: number | null
  label_11: string | null
  amount_11: number | null
  label_12: string | null
  amount_12: number | null
  label_13: string | null
  amount_13: number | null
  label_14: string | null
  amount_14: number | null
  label_15: string | null
  amount_15: number | null
  label_16: string | null
  amount_16: number | null
  label_17: string | null
  amount_17: number | null
  label_18: string | null
  amount_18: number | null
  label_19: string | null
  amount_19: number | null
  label_20: string | null
  amount_20: number | null
  label_21: string | null
  amount_21: number | null
  label_22: string | null
  amount_22: number | null
  label_23: string | null
  amount_23: number | null
  label_24: string | null
  amount_24: number | null
  label_25: string | null
  amount_25: number | null
  label_26: string | null
  amount_26: number | null
  label_27: string | null
  amount_27: number | null
  label_28: string | null
  amount_28: number | null
  score_01: number | null
  score_02: number | null
  score_03: number | null
  score_04: number | null
  score_05: number | null
  score_06: number | null
  score_07: number | null
  score_08: number | null
}

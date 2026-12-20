import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","ordered_on","paid_at"],
        "types": ["数値","日付","時点"],
        "rows": [
          ["101","2026-03-31","2026-04-01 00:00:00+09"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","ordered_on","paid_at"],
        "types": ["数値","日付","時点"],
        "rows": [
          ["101","2026-03-31","2026-04-01 00:00:00+09"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","ordered_on","paid_at"],
        "types": ["数値","日付","時点"],
        "rows": []
      }
    }
  ]
});

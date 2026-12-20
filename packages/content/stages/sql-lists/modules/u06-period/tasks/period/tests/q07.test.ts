import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["returns_log"],
  "ordered": true,
  "hint": "日付の意味と日本時間の月の始まり、翌月初の直前を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["return_id","accepted_at"],
        "types": ["数値","時点"],
        "rows": [
          ["1","2026-04-01 00:00:00+09"],
          ["3","2026-04-30 23:59:59.8+09"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["return_id","accepted_at"],
        "types": ["数値","時点"],
        "rows": [
          ["9","2026-04-01 00:00:00+09"],
          ["13","2026-04-05 10:00:00+09"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["return_id","accepted_at"],
        "types": ["数値","時点"],
        "rows": []
      }
    }
  ]
});

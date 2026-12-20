import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["attendance"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["log_id","result","recorded_at"],
        "types": ["数値","文字列","時点"],
        "rows": [
          ["3","出席","2026-04-03 11:00:00+09"],
          ["2","欠席","2026-04-03 11:00:00+09"],
          ["1","出席","2026-04-03 10:00:00+09"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["log_id","result","recorded_at"],
        "types": ["数値","文字列","時点"],
        "rows": [
          ["3","欠席","2026-04-01 12:00:00+09"],
          ["8","出席","2026-04-01 08:00:00+09"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["log_id","result","recorded_at"],
        "types": ["数値","文字列","時点"],
        "rows": []
      }
    },
    {
      "key": "missing",
      "title": "ほかの予約にだけ履歴があるときは0行になる",
      "result": {
        "names": ["log_id","result","recorded_at"],
        "types": ["数値","文字列","時点"],
        "rows": []
      }
    }
  ]
});

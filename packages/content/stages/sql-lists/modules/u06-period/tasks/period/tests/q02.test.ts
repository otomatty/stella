import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["circulation"],
  "ordered": true,
  "hint": "日付の意味と日本時間の月の始まり、翌月初の直前を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["loan_id","due_on"],
        "types": ["数値","日付"],
        "rows": [
          ["11","2026-04-01"],
          ["12","2026-04-30"],
          ["15","2026-04-01"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["loan_id","due_on"],
        "types": ["数値","日付"],
        "rows": [
          ["13","2026-04-30"],
          ["17","2026-04-01"],
          ["19","2026-04-01"],
          ["21","2026-04-30"],
          ["45","2026-04-25"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["loan_id","due_on"],
        "types": ["数値","日付"],
        "rows": []
      }
    }
  ]
});

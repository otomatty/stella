import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["sessions"],
  "ordered": true,
  "hint": "申込日と開催日を区別し、必要な列だけを予約ごとに並べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["session_id","room","held_on"],
        "types": ["数値","文字列","日付"],
        "rows": [
          ["11","A","2026-04-03"],
          ["12","A","2026-04-20"],
          ["13","B","2026-04-21"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["session_id","room","held_on"],
        "types": ["数値","文字列","日付"],
        "rows": [
          ["11","A","2026-04-01"],
          ["12","A","2026-04-01"],
          ["17","C","2026-04-21"],
          ["16","A","2026-04-24"],
          ["19","D","2026-04-26"],
          ["13","B","2026-04-30"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "前年4月と対象月の前後だけなら0行になる",
      "result": {
        "names": ["session_id","room","held_on"],
        "types": ["数値","文字列","日付"],
        "rows": []
      }
    }
  ]
});

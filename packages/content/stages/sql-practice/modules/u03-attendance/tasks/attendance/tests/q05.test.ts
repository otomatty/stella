import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["sessions","bookings","attendance","months"],
  "ordered": true,
  "hint": "同じ時刻の訂正、履歴なし、同じ人の複数予約を照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["month","visits","people","diff"],
        "types": ["日付","数値","数値","数値"],
        "rows": [
          ["2026-04-01","2","1",null],
          ["2026-05-01","1","1","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["month","visits","people","diff"],
        "types": ["日付","数値","数値","数値"],
        "rows": [
          ["2026-04-01","3","3",null],
          ["2026-05-01","0","0","-3"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["month","visits","people","diff"],
        "types": ["日付","数値","数値","数値"],
        "rows": [
          ["2026-04-01","0","0",null],
          ["2026-05-01","0","0","0"]
        ]
      }
    },
    {
      "key": "missing",
      "title": "出席者がいない4月を0人として5月の人数と比較する",
      "result": {
        "names": ["month","visits","people","diff"],
        "types": ["日付","数値","数値","数値"],
        "rows": [
          ["2026-04-01","0","0",null],
          ["2026-05-01","1","1","1"]
        ]
      }
    }
  ]
});

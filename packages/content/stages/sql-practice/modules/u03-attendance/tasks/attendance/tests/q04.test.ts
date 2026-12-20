import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["sessions","bookings","attendance"],
  "ordered": true,
  "hint": "同じ時刻の訂正、履歴なし、同じ人の複数予約を照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["session_id","present"],
        "types": ["数値","数値"],
        "rows": [
          ["11","1"],
          ["12","1"],
          ["13","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["session_id","present"],
        "types": ["数値","数値"],
        "rows": [
          ["11","1"],
          ["12","1"],
          ["13","0"],
          ["16","1"],
          ["17","0"],
          ["19","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["session_id","present"],
        "types": ["数値","数値"],
        "rows": [
          ["11","0"],
          ["12","0"],
          ["13","0"]
        ]
      }
    },
    {
      "key": "missing",
      "title": "有効な出席が0件でも開催回ごとに1行を残す",
      "result": {
        "names": ["session_id","present"],
        "types": ["数値","数値"],
        "rows": [
          ["11","0"],
          ["12","0"],
          ["13","0"]
        ]
      }
    }
  ]
});

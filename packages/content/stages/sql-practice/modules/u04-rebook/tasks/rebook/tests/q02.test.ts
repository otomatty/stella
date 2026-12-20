import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["sessions","bookings"],
  "ordered": false,
  "hint": "元の番号、空席、最新の予約状態、履歴の件数を順に確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["session_id","seats"],
        "types": ["数値","数値"],
        "rows": [
          ["13","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["session_id","seats"],
        "types": ["数値","数値"],
        "rows": [
          ["13","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["session_id","seats"],
        "types": ["数値","数値"],
        "rows": [
          ["13","2"]
        ]
      }
    },
    {
      "key": "full",
      "title": "空席がない場合は予約も履歴も変えない",
      "result": {
        "names": ["session_id","seats"],
        "types": ["数値","数値"],
        "rows": [
          ["13","0"]
        ]
      }
    }
  ]
});

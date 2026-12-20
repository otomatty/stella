import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["sessions","bookings","attendance"],
  "ordered": true,
  "hint": "対象の期間、最後の状態、0件でも報告に残すものを確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["room","present","seats"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","2","2"],
          ["B","0","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["room","present","seats"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","3","3"],
          ["B","0","2"],
          ["C","0","1"],
          ["D","0","8"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "予約がない会場では当年4月の定員だけを空席として数える",
      "result": {
        "names": ["room","present","seats"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","0","3"],
          ["B","0","2"]
        ]
      }
    },
    {
      "key": "missing",
      "title": "出欠記録がない有効予約は出席に数えず、空席からは引く",
      "result": {
        "names": ["room","present","seats"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","0","2"],
          ["B","0","2"]
        ]
      }
    }
  ]
});

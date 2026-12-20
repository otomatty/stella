import { checkSql } from "./check";

checkSql("q06", {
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
          ["A","1","1"],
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
          ["A","2","2"],
          ["B","0","2"],
          ["C","0","1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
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
      "title": "未記録の予約を出席数に含めず、会場の空席を正しく数える",
      "result": {
        "names": ["room","present","seats"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","0","1"],
          ["B","0","2"]
        ]
      }
    }
  ]
});

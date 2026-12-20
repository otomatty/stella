import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["sessions","bookings","attendance"],
  "ordered": true,
  "hint": "対象の期間、最後の状態、0件でも報告に残すものを確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["session_id","present","seats"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["11","1","1"],
          ["13","0","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["session_id","present","seats"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["11","1","0"],
          ["13","0","2"],
          ["16","1","2"],
          ["17","0","1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["session_id","present","seats"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["11","0","3"],
          ["13","0","2"]
        ]
      }
    },
    {
      "key": "missing",
      "title": "出欠が未記録でも有効な予約は空席から引く",
      "result": {
        "names": ["session_id","present","seats"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["11","0","1"],
          ["13","0","2"]
        ]
      }
    }
  ]
});

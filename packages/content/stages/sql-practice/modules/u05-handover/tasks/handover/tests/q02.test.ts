import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["sessions","bookings","students"],
  "ordered": true,
  "hint": "対象の期間、最後の状態、0件でも報告に残すものを確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["room","session_id","booking_id","name"],
        "types": ["文字列","数値","数値","文字列"],
        "rows": [
          ["A","11","201","甲"],
          ["A","11","202","乙"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["room","session_id","booking_id","name"],
        "types": ["文字列","数値","数値","文字列"],
        "rows": [
          ["A","11","201","甲"],
          ["A","11","207","甲"],
          ["A","16","211","丙"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["room","session_id","booking_id","name"],
        "types": ["文字列","数値","数値","文字列"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["sessions","bookings"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","session_id"],
        "types": ["数値","数値"],
        "rows": [
          ["201","11"],
          ["202","11"],
          ["203","12"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["booking_id","session_id"],
        "types": ["数値","数値"],
        "rows": [
          ["201","11"],
          ["203","12"],
          ["207","11"],
          ["208","12"],
          ["211","16"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["booking_id","session_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

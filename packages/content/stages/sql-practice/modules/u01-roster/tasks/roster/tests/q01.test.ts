import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["students","bookings"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","student_id"],
        "types": ["数値","数値"],
        "rows": [
          ["201","1"],
          ["202","2"],
          ["203","1"],
          ["204","3"],
          ["205","3"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["booking_id","student_id"],
        "types": ["数値","数値"],
        "rows": [
          ["201","1"],
          ["203","1"],
          ["204","3"],
          ["207","4"],
          ["208","2"],
          ["211","3"],
          ["212","1"],
          ["213","3"],
          ["214","5"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["booking_id","student_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

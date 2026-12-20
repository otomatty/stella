import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["sessions","students","bookings"],
  "ordered": true,
  "hint": "申込日と開催日を区別し、必要な列だけを予約ごとに並べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","student_id","name"],
        "types": ["数値","数値","文字列"],
        "rows": [
          ["201","1","甲"],
          ["202","2","乙"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["booking_id","student_id","name"],
        "types": ["数値","数値","文字列"],
        "rows": [
          ["201","1","甲"],
          ["207","4","甲"],
          ["211","3","丙"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["booking_id","student_id","name"],
        "types": ["数値","数値","文字列"],
        "rows": []
      }
    }
  ]
});

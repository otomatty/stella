import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["sessions","bookings","students"],
  "ordered": true,
  "hint": "申込日と開催日を区別し、必要な列だけを予約ごとに並べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["201","甲"],
          ["202","乙"],
          ["203","甲"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["booking_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["201","甲"],
          ["203","甲"],
          ["207","甲"],
          ["208","乙"],
          ["211","丙"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["booking_id","name"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

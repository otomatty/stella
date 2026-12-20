import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["sessions","bookings","students"],
  "ordered": true,
  "hint": "申込日と開催日を区別し、必要な列だけを予約ごとに並べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["held_on","session_id","booking_id","name"],
        "types": ["日付","数値","数値","文字列"],
        "rows": [
          ["2026-04-03","11","201","甲"],
          ["2026-04-03","11","202","乙"],
          ["2026-04-20","12","203","甲"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["held_on","session_id","booking_id","name"],
        "types": ["日付","数値","数値","文字列"],
        "rows": [
          ["2026-04-01","11","201","甲"],
          ["2026-04-01","11","207","甲"],
          ["2026-04-01","12","203","甲"],
          ["2026-04-01","12","208","乙"],
          ["2026-04-24","16","211","丙"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["held_on","session_id","booking_id","name"],
        "types": ["日付","数値","数値","文字列"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["sessions","bookings"],
  "ordered": true,
  "hint": "申込日と開催日を区別し、必要な列だけを予約ごとに並べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","session_id","applied_on"],
        "types": ["数値","数値","日付"],
        "rows": [
          ["201","11","2026-03-21"],
          ["202","11","2026-04-02"],
          ["203","12","2026-04-01"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["booking_id","session_id","applied_on"],
        "types": ["数値","数値","日付"],
        "rows": [
          ["201","11","2026-03-22"],
          ["203","12","2026-04-11"],
          ["207","11","2026-04-01"],
          ["208","12","2026-03-21"],
          ["211","16","2026-04-01"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["booking_id","session_id","applied_on"],
        "types": ["数値","数値","日付"],
        "rows": []
      }
    }
  ]
});

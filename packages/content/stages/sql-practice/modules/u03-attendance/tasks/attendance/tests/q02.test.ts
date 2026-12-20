import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["sessions","bookings","attendance"],
  "ordered": true,
  "hint": "同じ時刻の訂正、履歴なし、同じ人の複数予約を照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","student_id"],
        "types": ["数値","数値"],
        "rows": [
          ["201","1"],
          ["203","1"]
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
          ["203","1"],
          ["207","4"],
          ["211","3"]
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
    },
    {
      "key": "missing",
      "title": "記録がない人も最新が欠席の人も出席者に含めない",
      "result": {
        "names": ["booking_id","student_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

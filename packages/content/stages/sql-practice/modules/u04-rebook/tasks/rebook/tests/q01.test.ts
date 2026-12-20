import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["bookings"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","session_id","student_id","state"],
        "types": ["数値","数値","数値","文字列"],
        "rows": [
          ["204","13","3","キャンセル"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["booking_id","session_id","student_id","state"],
        "types": ["数値","数値","数値","文字列"],
        "rows": [
          ["204","13","3","キャンセル"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["booking_id","session_id","student_id","state"],
        "types": ["数値","数値","数値","文字列"],
        "rows": []
      }
    }
  ]
});

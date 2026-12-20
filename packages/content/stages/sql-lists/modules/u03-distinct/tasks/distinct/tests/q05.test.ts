import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["entries"],
  "ordered": true,
  "hint": "同じ人か、同じ注文か、同じ列の組かを区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["student_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["3","佐藤"],
          ["5","吉田"],
          ["7","森"],
          ["8","森"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["student_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["1","奥"],
          ["3","沢"],
          ["4","沢"],
          ["5","赤井"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["student_id","name"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

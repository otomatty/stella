import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["payments"],
  "ordered": true,
  "hint": "同じ人が複数回登場したときと、同じ名前の別人がいるときを確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["user_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["4","吉田"],
          ["5","森"],
          ["7","山田"],
          ["8","森"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["user_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["1","杉"],
          ["3","林"],
          ["6","白井"],
          ["7","林"],
          ["9","花田"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["user_id","name"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

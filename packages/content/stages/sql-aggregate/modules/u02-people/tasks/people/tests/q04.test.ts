import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "同じ人が複数回登場したときと、同じ名前の別人がいるときを確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["orders","people"],
        "types": ["数値","数値"],
        "rows": [
          ["3","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["orders","people"],
        "types": ["数値","数値"],
        "rows": [
          ["5","3"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["orders","people"],
        "types": ["数値","数値"],
        "rows": [
          ["0","0"]
        ]
      }
    }
  ]
});

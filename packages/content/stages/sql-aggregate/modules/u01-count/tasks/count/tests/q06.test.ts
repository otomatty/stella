import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["entries"],
  "ordered": false,
  "hint": "行そのものの数と、値のある行の数を比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["active","graded"],
        "types": ["数値","数値"],
        "rows": [
          ["5","4"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["active","graded"],
        "types": ["数値","数値"],
        "rows": [
          ["6","5"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["active","graded"],
        "types": ["数値","数値"],
        "rows": [
          ["0","0"]
        ]
      }
    }
  ]
});

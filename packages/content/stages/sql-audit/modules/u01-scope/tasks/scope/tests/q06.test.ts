import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["payments"],
  "ordered": false,
  "hint": "基準日、費用の内訳、数える対象を依頼と照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["people","total"],
        "types": ["数値","数値"],
        "rows": [
          ["3","6100"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["people","total"],
        "types": ["数値","数値"],
        "rows": [
          ["3","11999"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["people","total"],
        "types": ["数値","数値"],
        "rows": [
          ["0","0"]
        ]
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["passes"],
  "ordered": false,
  "hint": "下限、上限、状態を分け、すべてを満たすか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["area","pass_id"],
        "types": ["文字列","数値"],
        "rows": [
          ["北","1"],
          ["東","9"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["area","pass_id"],
        "types": ["文字列","数値"],
        "rows": [
          ["西","16"],
          ["北","10"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["area","pass_id"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

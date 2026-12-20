import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["orders","customers"],
  "ordered": true,
  "hint": "左右のどの番号を結んだか、元の行と対応させましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","name","amount"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["103","井上","4500"],
          ["101","青木","3000"],
          ["102","青木","3000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","name","amount"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["103","井上","4500"],
          ["106","青木","4000"],
          ["206","森","4000"],
          ["211","森","4000"],
          ["101","青木","3000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","name","amount"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    }
  ]
});

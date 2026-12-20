import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "基準日、費用の内訳、数える対象を依頼と照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["102","3000"],
          ["103","4500"],
          ["105","2800"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["102","2999"],
          ["103","4500"],
          ["106","4000"],
          ["206","4000"],
          ["211","4000"],
          ["215","2000"],
          ["216","2000"],
          ["217","2000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

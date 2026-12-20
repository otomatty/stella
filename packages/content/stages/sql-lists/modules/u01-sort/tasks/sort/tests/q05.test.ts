import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["base"],
  "ordered": true,
  "hint": "どの列で先に比べ、同じ値のときはどの列を使うか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["103","4500"],
          ["101","3000"],
          ["102","3000"]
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
          ["208","5000"],
          ["207","4999"],
          ["215","3001"],
          ["205","3000"],
          ["218","3000"]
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

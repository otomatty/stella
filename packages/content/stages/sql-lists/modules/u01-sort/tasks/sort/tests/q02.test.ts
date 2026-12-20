import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["base"],
  "ordered": true,
  "hint": "どの列で先に比べ、同じ値のときはどの列を使うか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["102","1"],
          ["103","2"],
          ["104","3"],
          ["105","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["205","5"],
          ["207","9"],
          ["208","9"],
          ["215","8"],
          ["218","5"],
          ["219","8"],
          ["230","8"],
          ["250","5"],
          ["267","9"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

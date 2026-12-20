import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["base"],
  "ordered": false,
  "hint": "ちょうど境界にある行を含めるか、値を一つずつ確かめましょう。",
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
          ["104","8000"]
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
          ["267","3000"],
          ["215","3001"],
          ["205","3000"],
          ["218","3000"],
          ["208","5000"],
          ["207","4999"],
          ["230","7000"]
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

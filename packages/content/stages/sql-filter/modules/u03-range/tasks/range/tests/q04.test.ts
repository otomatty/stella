import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["base"],
  "ordered": false,
  "hint": "下限、上限、状態を分け、すべてを満たすか確かめましょう。",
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
          ["103","4500"]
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
          ["207","4999"]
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

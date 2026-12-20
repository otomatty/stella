import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["base"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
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
          ["104","8000"],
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
          ["205","3000"],
          ["207","4999"],
          ["208","5000"],
          ["215","3001"],
          ["218","3000"],
          ["219","2999"],
          ["230","7000"],
          ["250","0"],
          ["267","3000"]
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

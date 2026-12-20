import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["base"],
  "ordered": false,
  "hint": "元の票から対象の番号に印を付け、金額が同じ別の行も確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["1","102","3000"],
          ["2","103","4500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["8","215","3001"],
          ["5","205","3000"],
          ["5","218","3000"],
          ["9","207","4999"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

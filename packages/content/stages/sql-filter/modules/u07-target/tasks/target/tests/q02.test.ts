import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["base"],
  "ordered": false,
  "hint": "元の票から対象の番号に印を付け、金額が同じ別の行も確かめましょう。",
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
          ["219","8"],
          ["215","8"],
          ["205","5"],
          ["218","5"],
          ["208","9"],
          ["207","9"],
          ["250","5"]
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

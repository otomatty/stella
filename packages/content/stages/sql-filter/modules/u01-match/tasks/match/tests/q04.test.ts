import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["base"],
  "ordered": false,
  "hint": "読む表と、引用符で囲む状態の文字を確認しましょう。",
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
          ["219","2999"],
          ["215","3001"],
          ["205","3000"],
          ["218","3000"],
          ["208","5000"],
          ["207","4999"],
          ["250","0"]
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

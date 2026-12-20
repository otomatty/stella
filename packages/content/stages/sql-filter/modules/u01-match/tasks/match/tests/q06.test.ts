import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["base"],
  "ordered": false,
  "hint": "読む表と、引用符で囲む状態の文字を確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","order_id"],
        "types": ["数値","数値"],
        "rows": [
          ["1","101"],
          ["1","102"],
          ["2","103"],
          ["2","105"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","order_id"],
        "types": ["数値","数値"],
        "rows": [
          ["8","219"],
          ["8","215"],
          ["5","205"],
          ["5","218"],
          ["9","208"],
          ["9","207"],
          ["8","230"],
          ["5","250"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","order_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

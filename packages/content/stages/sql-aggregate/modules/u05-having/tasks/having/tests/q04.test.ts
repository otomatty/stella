import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["base"],
  "ordered": true,
  "hint": "1件ずつ調べる条件と、合計してから調べる条件を切り分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["1","6000"],
          ["2","7300"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["5","6000"],
          ["8","6000"],
          ["9","9999"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","total"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

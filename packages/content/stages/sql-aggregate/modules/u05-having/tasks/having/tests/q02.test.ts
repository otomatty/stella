import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["orders"],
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
          ["1","10000"],
          ["2","15500"],
          ["3","15000"]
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
          ["1","7000"],
          ["2","19300"],
          ["3","9000"],
          ["6","5500"],
          ["9","8000"]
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

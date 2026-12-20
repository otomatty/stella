import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "記録がない人も残り、対応しない行を1件と数えていないか見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","3","10000"],
          ["2","4","18300"],
          ["3","2","15000"],
          ["4","0","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","3","9999"],
          ["2","4","19300"],
          ["3","1","9000"],
          ["4","0","0"],
          ["5","3","6000"],
          ["6","1","5500"],
          ["9","2","8000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

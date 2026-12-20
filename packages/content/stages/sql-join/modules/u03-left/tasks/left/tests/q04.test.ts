import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "記録がない人も残り、対応しない行を1件と数えていないか見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","orders"],
        "types": ["数値","数値"],
        "rows": [
          ["1","3"],
          ["2","4"],
          ["3","2"],
          ["4","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","orders"],
        "types": ["数値","数値"],
        "rows": [
          ["1","3"],
          ["2","4"],
          ["3","1"],
          ["4","0"],
          ["5","3"],
          ["6","1"],
          ["9","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","orders"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

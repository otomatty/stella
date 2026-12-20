import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "記録がない人も残り、対応しない行を1件と数えていないか見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["4","大野"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["4","木谷"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","name"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "結果の1行が何を表すかを決め、まとめる列が多過ぎないか見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","2","6000"],
          ["2","1","4500"]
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
          ["1","2","7000"],
          ["2","1","4500"],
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

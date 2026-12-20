import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "結果の1行が何を表すかを決め、まとめる列が多過ぎないか見直しましょう。",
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
          ["3","2"]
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

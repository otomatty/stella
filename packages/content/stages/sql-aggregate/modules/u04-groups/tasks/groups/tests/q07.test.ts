import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["lunch"],
  "ordered": true,
  "hint": "結果の1行が何を表すかを決め、まとめる列が多過ぎないか見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["office_id","meals","people","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["1","3","2","1600"],
          ["2","1","1","400"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["office_id","meals","people","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["1","2","1","800"],
          ["2","1","1","800"],
          ["3","1","1","400"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["office_id","meals","people","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

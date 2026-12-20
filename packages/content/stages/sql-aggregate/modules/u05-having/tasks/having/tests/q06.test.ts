import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["rental"],
  "ordered": true,
  "hint": "1件ずつ調べる条件と、合計してから調べる条件を切り分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["team_id","n","total_days"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","1","5"],
          ["3","2","5"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["team_id","n","total_days"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["4","1","7"],
          ["7","2","6"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["team_id","n","total_days"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

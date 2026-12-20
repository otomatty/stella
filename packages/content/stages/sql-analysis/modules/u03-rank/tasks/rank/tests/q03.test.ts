import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["scores"],
  "ordered": true,
  "hint": "同じ点数の次の順位と、連番の境目を見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["group_id","athlete_id","points"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","11","100"],
          ["2","18","80"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["group_id","athlete_id","points"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["2","31","50"],
          ["4","21","90"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["group_id","athlete_id","points"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "同じ年の同じ月か、日本時間でどの月かを確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["month","total"],
        "types": ["日付","数値"],
        "rows": [
          ["2026-04-01","10500"],
          ["2026-05-01","4000"],
          ["2026-07-01","5000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["month","total"],
        "types": ["日付","数値"],
        "rows": [
          ["2026-04-01","19500"],
          ["2026-05-01","4600"],
          ["2026-06-01","7100"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["month","total"],
        "types": ["日付","数値"],
        "rows": []
      }
    }
  ]
});

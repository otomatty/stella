import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["monthly"],
  "ordered": true,
  "hint": "最初の月、取引のない月、累計の始めを確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["month","total","previous"],
        "types": ["日付","数値","数値"],
        "rows": [
          ["2026-04-01","10500",null],
          ["2026-05-01","4000","10500"],
          ["2026-06-01","0","4000"],
          ["2026-07-01","5000","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["month","total","previous"],
        "types": ["日付","数値","数値"],
        "rows": [
          ["2026-03-01","1000",null],
          ["2026-04-01","2500","1000"],
          ["2026-05-01","0","2500"],
          ["2026-06-01","8000","0"],
          ["2026-07-01","2500","8000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["month","total","previous"],
        "types": ["日付","数値","数値"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["monthly"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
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
          ["2026-06-01","0"],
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
          ["2026-03-01","1000"],
          ["2026-04-01","2500"],
          ["2026-05-01","0"],
          ["2026-06-01","8000"],
          ["2026-07-01","2500"]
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

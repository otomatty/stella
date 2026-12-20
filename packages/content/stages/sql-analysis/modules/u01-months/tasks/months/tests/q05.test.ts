import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["visits"],
  "ordered": true,
  "hint": "同じ年の同じ月か、日本時間でどの月かを確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["month","visits"],
        "types": ["日付","数値"],
        "rows": [
          ["2025-04-01","1"],
          ["2026-03-01","1"],
          ["2026-04-01","3"],
          ["2026-05-01","1"],
          ["2026-07-01","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["month","visits"],
        "types": ["日付","数値"],
        "rows": [
          ["2025-04-01","1"],
          ["2026-04-01","2"],
          ["2026-05-01","1"],
          ["2026-06-01","1"],
          ["2026-08-01","1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["month","visits"],
        "types": ["日付","数値"],
        "rows": []
      }
    }
  ]
});

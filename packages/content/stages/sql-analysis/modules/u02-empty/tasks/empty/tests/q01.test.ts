import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["month","orders"],
        "types": ["日付","数値"],
        "rows": [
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
        "names": ["month","orders"],
        "types": ["日付","数値"],
        "rows": [
          ["2026-04-01","5"],
          ["2026-05-01","1"],
          ["2026-06-01","1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["month","orders"],
        "types": ["日付","数値"],
        "rows": []
      }
    }
  ]
});

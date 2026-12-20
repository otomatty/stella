import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "分母と分子を別々に確かめ、0件と0％を区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["pct"],
        "types": ["数値"],
        "rows": [
          ["33.3"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["pct"],
        "types": ["数値"],
        "rows": [
          ["57.1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["pct"],
        "types": ["数値"],
        "rows": [
          [null]
        ]
      }
    }
  ]
});

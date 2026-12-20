import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["survey"],
  "ordered": false,
  "hint": "分母と分子を別々に確かめ、0件と0％を区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["sent","replies","pct"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["3","2","66.7"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["sent","replies","pct"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["2","0","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["sent","replies","pct"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["0","0",null]
        ]
      }
    }
  ]
});

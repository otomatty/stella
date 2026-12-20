import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["mean"],
        "types": ["数値"],
        "rows": [
          ["4042.8571428571428571"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["mean"],
        "types": ["数値"],
        "rows": [
          ["3608.25"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["mean"],
        "types": ["数値"],
        "rows": [
          [null]
        ]
      }
    }
  ]
});

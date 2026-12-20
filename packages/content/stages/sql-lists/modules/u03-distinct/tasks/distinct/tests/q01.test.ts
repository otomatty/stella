import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["base"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id"],
        "types": ["数値"],
        "rows": [
          ["1"],
          ["1"],
          ["2"],
          ["2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id"],
        "types": ["数値"],
        "rows": [
          ["5"],
          ["5"],
          ["5"],
          ["8"],
          ["8"],
          ["9"],
          ["9"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id"],
        "types": ["数値"],
        "rows": []
      }
    }
  ]
});

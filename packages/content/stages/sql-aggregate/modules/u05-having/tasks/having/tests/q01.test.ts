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
        "names": ["customer_id","n"],
        "types": ["数値","数値"],
        "rows": [
          ["1","3"],
          ["2","4"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","n"],
        "types": ["数値","数値"],
        "rows": [
          ["1","3"],
          ["2","4"],
          ["5","3"],
          ["9","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","n"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

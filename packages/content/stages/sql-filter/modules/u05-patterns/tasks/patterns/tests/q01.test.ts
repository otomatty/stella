import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["parcels"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["area","slip_no"],
        "types": ["文字列","文字列"],
        "rows": [
          ["東","007"],
          ["東","012"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["area","slip_no"],
        "types": ["文字列","文字列"],
        "rows": [
          ["西","004"],
          ["東","009"],
          ["東","001"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["area","slip_no"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

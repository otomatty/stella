import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["orders","customers"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["1","青木"],
          ["2","井上"],
          ["3","上田"],
          ["4","大野"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["1","青木"],
          ["2","井上"],
          ["3","新田"],
          ["4","木谷"],
          ["5","青木"],
          ["6","高井"],
          ["9","森"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","name"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

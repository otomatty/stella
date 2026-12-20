import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "内側の結果を取り出し、外側のどの行と照合するか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","name"],
        "types": ["数値","文字列"],
        "rows": [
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
          ["3","新田"],
          ["4","木谷"],
          ["6","高井"]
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

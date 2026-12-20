import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "結果の1行が何を表すかを決め、まとめる列が多過ぎないか見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","status","n"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","支払済み","3"],
          ["2","支払済み","4"],
          ["3","キャンセル","1"],
          ["3","未払い","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","status","n"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","支払済み","3"],
          ["2","支払済み","4"],
          ["3","キャンセル","1"],
          ["5","支払済み","3"],
          ["6","未払い","1"],
          ["9","支払済み","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","status","n"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    }
  ]
});

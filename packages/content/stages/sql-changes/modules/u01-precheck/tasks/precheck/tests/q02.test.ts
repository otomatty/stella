import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "承認された番号と元の状態を一つずつ照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","status"],
        "types": ["数値","文字列"],
        "rows": [
          ["102","支払済み"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","status"],
        "types": ["数値","文字列"],
        "rows": [
          ["102","支払済み"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","status"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

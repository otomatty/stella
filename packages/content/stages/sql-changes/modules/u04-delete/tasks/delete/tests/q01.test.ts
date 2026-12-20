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
        "names": ["order_id","amount","status"],
        "types": ["数値","数値","文字列"],
        "rows": [
          ["102","3000","支払済み"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","amount","status"],
        "types": ["数値","数値","文字列"],
        "rows": [
          ["102","2999","支払済み"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","amount","status"],
        "types": ["数値","数値","文字列"],
        "rows": []
      }
    }
  ]
});

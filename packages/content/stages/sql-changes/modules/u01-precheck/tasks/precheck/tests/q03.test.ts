import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "承認された番号と元の状態を一つずつ照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","amount","ordered_on"],
        "types": ["数値","数値","日付"],
        "rows": [
          ["101","3000","2026-03-31"],
          ["102","3000","2026-04-30"],
          ["106","4000","2026-04-30"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","amount","ordered_on"],
        "types": ["数値","数値","日付"],
        "rows": [
          ["101","3000","2026-03-31"],
          ["102","2999","2026-04-10"],
          ["106","4000","2026-04-29"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","amount","ordered_on"],
        "types": ["数値","数値","日付"],
        "rows": []
      }
    }
  ]
});

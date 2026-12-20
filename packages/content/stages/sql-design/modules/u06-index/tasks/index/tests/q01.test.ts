import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["corrected"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","ordered_on"],
        "types": ["数値","日付"],
        "rows": [
          ["102","2026-04-30"],
          ["106","2026-04-30"],
          ["101","2026-03-31"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","ordered_on"],
        "types": ["数値","日付"],
        "rows": [
          ["106","2026-04-29"],
          ["102","2026-04-10"],
          ["101","2026-03-31"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","ordered_on"],
        "types": ["数値","日付"],
        "rows": []
      }
    }
  ]
});

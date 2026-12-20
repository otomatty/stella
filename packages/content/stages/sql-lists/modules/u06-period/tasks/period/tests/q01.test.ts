import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["parcels"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["slip_no","sent_on"],
        "types": ["文字列","日付"],
        "rows": [
          ["011","2026-03-31"],
          ["018","2026-04-01"],
          ["007","2026-04-30"],
          ["105","2026-05-01"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["slip_no","sent_on"],
        "types": ["文字列","日付"],
        "rows": [
          ["003","2026-04-01"],
          ["001","2026-04-06"],
          ["018","2026-04-10"],
          ["002","2026-04-30"],
          ["012","2026-05-01"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["slip_no","sent_on"],
        "types": ["文字列","日付"],
        "rows": []
      }
    }
  ]
});

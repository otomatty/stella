import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["circulation"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["loan_id","title"],
        "types": ["数値","文字列"],
        "rows": [
          ["11","空の図鑑"],
          ["16","海の図鑑"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["loan_id","title"],
        "types": ["数値","文字列"],
        "rows": [
          ["45","森の図鑑"],
          ["18","空の図鑑"],
          ["19","空の図鑑"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["loan_id","title"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

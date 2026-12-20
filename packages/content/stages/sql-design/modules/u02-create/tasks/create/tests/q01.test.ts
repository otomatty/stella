import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["drafts"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","draft_id"],
        "types": ["文字列","数値"],
        "rows": [
          ["007","7"],
          ["008","8"],
          ["014","9"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","draft_id"],
        "types": ["文字列","数値"],
        "rows": [
          ["072","7"],
          ["008","8"],
          ["011","11"],
          ["007","39"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","draft_id"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

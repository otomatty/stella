import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "承認された番号と元の状態を一つずつ照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["n"],
        "types": ["数値"],
        "rows": [
          ["1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["n"],
        "types": ["数値"],
        "rows": [
          ["1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["n"],
        "types": ["数値"],
        "rows": [
          ["0"]
        ]
      }
    }
  ]
});

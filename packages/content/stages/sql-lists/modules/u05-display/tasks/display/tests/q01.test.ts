import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["items"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","name"],
        "types": ["文字列","文字列"],
        "rows": [
          ["002","赤いノート"],
          ["011","絵で学ぶ青"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","name"],
        "types": ["文字列","文字列"],
        "rows": [
          ["001","青いペン"],
          ["411","青い図鑑"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","name"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

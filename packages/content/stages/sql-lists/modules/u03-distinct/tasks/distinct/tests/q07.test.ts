import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["routes"],
  "ordered": true,
  "hint": "同じ人か、同じ注文か、同じ列の組かを区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["route","stop"],
        "types": ["文字列","数値"],
        "rows": [
          ["01","1"],
          ["01","2"],
          ["02","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["route","stop"],
        "types": ["文字列","数値"],
        "rows": [
          ["01","8"],
          ["03","2"],
          ["03","4"],
          ["07","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["route","stop"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

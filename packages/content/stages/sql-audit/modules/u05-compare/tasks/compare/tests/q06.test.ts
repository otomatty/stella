import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["planned","shipped"],
  "ordered": true,
  "hint": "左右の一覧のどちらが基準か、同じ行をいくつ残すか見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","qty"],
        "types": ["文字列","数値"],
        "rows": [
          ["01","2"],
          ["02","1"],
          ["04","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","qty"],
        "types": ["文字列","数値"],
        "rows": [
          ["02","2"],
          ["20","4"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","qty"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

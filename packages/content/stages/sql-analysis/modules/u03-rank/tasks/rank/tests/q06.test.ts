import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["ranking"],
  "ordered": true,
  "hint": "同じ点数の次の順位と、連番の境目を見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["category","code","units"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["文具","E","10"],
          ["文具","F","5"],
          ["文具","G","5"],
          ["本","A","20"],
          ["本","C","20"],
          ["本","B","15"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["category","code","units"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["本","A","10"],
          ["本","B","10"],
          ["本","C","10"],
          ["食品","Y","8"],
          ["食品","U","6"],
          ["食品","W","6"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["category","code","units"],
        "types": ["文字列","文字列","数値"],
        "rows": []
      }
    }
  ]
});

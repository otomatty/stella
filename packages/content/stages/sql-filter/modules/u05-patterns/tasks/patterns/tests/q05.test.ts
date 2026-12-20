import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["items"],
  "ordered": false,
  "hint": "候補の範囲と、先頭だけか途中の文字も探すかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","name"],
        "types": ["文字列","文字列"],
        "rows": [
          ["001","青い鉛筆"],
          ["010","青い鳥"]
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
          ["010","青"],
          ["001","青いペン"],
          ["102","青い海"],
          ["028","青いペン"],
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

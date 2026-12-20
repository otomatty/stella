import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["items"],
  "ordered": false,
  "hint": "候補の範囲と、先頭だけか途中の文字も探すかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["name","code"],
        "types": ["文字列","文字列"],
        "rows": [
          ["青い鉛筆","001"],
          ["青い鳥","010"],
          ["絵で学ぶ青","011"],
          ["青いカップ","105"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["name","code"],
        "types": ["文字列","文字列"],
        "rows": [
          ["青","010"],
          ["海の青い鳥","013"],
          ["青いペン","001"],
          ["青い花","111"],
          ["青い海","102"],
          ["青いペン","028"],
          ["青い図鑑","411"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["name","code"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

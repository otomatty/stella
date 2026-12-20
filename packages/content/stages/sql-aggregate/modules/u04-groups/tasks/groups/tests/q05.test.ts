import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["shifts"],
  "ordered": true,
  "hint": "結果の1行が何を表すかを決め、まとめる列が多過ぎないか見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["team","jobs"],
        "types": ["文字列","数値"],
        "rows": [
          ["北","11"],
          ["東","9"],
          ["西","15"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["team","jobs"],
        "types": ["文字列","数値"],
        "rows": [
          ["北","6"],
          ["東","6"],
          ["西","16"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["team","jobs"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

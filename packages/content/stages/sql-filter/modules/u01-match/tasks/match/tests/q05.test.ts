import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["items"],
  "ordered": false,
  "hint": "読む表と、引用符で囲む状態の文字を確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["name","code"],
        "types": ["文字列","文字列"],
        "rows": [
          ["青い鉛筆","001"],
          ["赤いノート","002"]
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
          ["青いペン","001"],
          ["青いペン","028"],
          ["赤い箱","201"]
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

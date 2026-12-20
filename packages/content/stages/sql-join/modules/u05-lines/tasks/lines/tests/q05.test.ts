import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["products","lines"],
  "ordered": true,
  "hint": "1行に含まれる数量と、当時の単価を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","total"],
        "types": ["文字列","数値"],
        "rows": [
          ["A","6500"],
          ["B","7800"],
          ["C","16000"],
          ["D","13000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","total"],
        "types": ["文字列","数値"],
        "rows": [
          ["A","12000"],
          ["B","14000"],
          ["C","27699"],
          ["D","4100"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","total"],
        "types": ["文字列","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["code","total"],
        "types": ["文字列","数値"],
        "rows": [
          ["A","6500"],
          ["B","7800"],
          ["C","16000"],
          ["D","13000"]
        ]
      }
    }
  ]
});

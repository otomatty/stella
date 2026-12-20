import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["orders","lines","products"],
  "ordered": true,
  "hint": "1行に含まれる数量と、当時の単価を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","units","total"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","5","6500"],
          ["B","1","1000"],
          ["C","1","3000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","units","total"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","5","6500"],
          ["B","8","8000"],
          ["C","1","4000"],
          ["D","1","1000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","units","total"],
        "types": ["文字列","数値","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["code","units","total"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["A","5","6500"],
          ["B","1","1000"],
          ["C","1","3000"]
        ]
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["orders","lines"],
  "ordered": false,
  "hint": "結合の前後で同じ番号の行が何件に増えたかを見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["people","total"],
        "types": ["数値","数値"],
        "rows": [
          ["2","10500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["people","total"],
        "types": ["数値","数値"],
        "rows": [
          ["3","19500"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["people","total"],
        "types": ["数値","数値"],
        "rows": [
          ["0","0"]
        ]
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["people","total"],
        "types": ["数値","数値"],
        "rows": [
          ["2","10500"]
        ]
      }
    }
  ]
});

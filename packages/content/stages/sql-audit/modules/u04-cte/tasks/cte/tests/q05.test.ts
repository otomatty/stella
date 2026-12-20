import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["orders","lines"],
  "ordered": false,
  "hint": "各途中結果が1件につき1行か、複数の内訳に同じ費用を足していないかを調べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["goods","fees","billed"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["10500","800","11300"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["goods","fees","billed"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["19500","700","20200"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["goods","fees","billed"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["0","0","0"]
        ]
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["goods","fees","billed"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["10500","800","11300"]
        ]
      }
    },
    {
      "key": "discrepancy",
      "title": "代金と明細に差があるときも、依頼された方で計算できる",
      "result": {
        "names": ["goods","fees","billed"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["10800","800","11600"]
        ]
      }
    }
  ]
});

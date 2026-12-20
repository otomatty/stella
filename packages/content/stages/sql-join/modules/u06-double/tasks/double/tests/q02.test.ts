import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["orders","lines"],
  "ordered": true,
  "hint": "1回の処理、明細の1行、数量がいくつずつあるか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","line_no"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["101","2"],
          ["102","1"],
          ["103","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","line_no"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["101","2"],
          ["101","3"],
          ["103","1"],
          ["106","1"],
          ["206","1"],
          ["211","1"],
          ["211","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","line_no"],
        "types": ["数値","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["order_id","line_no"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["101","2"],
          ["101","3"],
          ["102","1"],
          ["103","1"]
        ]
      }
    }
  ]
});

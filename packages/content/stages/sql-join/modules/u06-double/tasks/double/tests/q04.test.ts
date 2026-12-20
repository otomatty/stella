import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["customers","orders","lines"],
  "ordered": true,
  "hint": "1回の処理、明細の1行、数量がいくつずつあるか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","orders","line_count","units"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["1","2","3","4"],
          ["2","1","1","3"],
          ["3","0","0","0"],
          ["4","0","0","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","orders","line_count","units"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["1","2","4","4"],
          ["2","1","1","3"],
          ["3","0","0","0"],
          ["4","0","0","0"],
          ["5","0","0","0"],
          ["6","0","0","0"],
          ["9","2","3","8"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","orders","line_count","units"],
        "types": ["数値","数値","数値","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["customer_id","orders","line_count","units"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["1","2","4","4"],
          ["2","1","1","3"],
          ["3","0","0","0"],
          ["4","0","0","0"]
        ]
      }
    }
  ]
});

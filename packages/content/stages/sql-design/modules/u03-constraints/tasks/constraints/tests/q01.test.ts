import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["corrected","lines"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","line_no","qty"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["101","1","2"],
          ["101","2","1"],
          ["103","1","3"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","line_no","qty"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["101","1","1"],
          ["101","2","1"],
          ["101","3","1"],
          ["103","1","3"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","line_no","qty"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["order_id","line_no","qty"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["101","1","1"],
          ["101","2","1"],
          ["101","3","1"],
          ["103","1","3"]
        ]
      }
    }
  ]
});

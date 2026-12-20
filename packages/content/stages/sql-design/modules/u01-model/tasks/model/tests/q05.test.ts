import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["lines","products"],
  "ordered": true,
  "hint": "どの番号でどの値が決まるのかを表から読み取りましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","line_no","subtotal"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["101","1","2000"],
          ["103","1","4500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","line_no","subtotal"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["101","1","1000"],
          ["101","3","1000"],
          ["103","1","4500"],
          ["204","1","5500"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","line_no","subtotal"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["order_id","line_no","subtotal"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["101","1","1000"],
          ["101","3","1000"],
          ["103","1","4500"]
        ]
      }
    }
  ]
});

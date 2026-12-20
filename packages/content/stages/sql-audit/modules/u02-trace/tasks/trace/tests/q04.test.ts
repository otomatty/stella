import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["orders","lines"],
  "ordered": true,
  "hint": "結合の前後で同じ番号の行が何件に増えたかを見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","copies"],
        "types": ["数値","数値"],
        "rows": [
          ["101","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","copies"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3"],
          ["211","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","copies"],
        "types": ["数値","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["order_id","copies"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3"]
        ]
      }
    }
  ]
});

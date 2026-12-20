import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "番号が指すのは人か取引か、表と列の意味に戻りましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

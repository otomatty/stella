import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "番号が指すのは人か取引か、表と列の意味に戻りましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["1","102","3000"],
          ["1","106","4000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["1","102","2999"],
          ["1","106","4000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

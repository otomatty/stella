import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "内側の結果を取り出し、外側のどの行と照合するか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["103","4500"],
          ["107","6000"],
          ["109","5000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["103","4500"],
          ["106","4000"],
          ["206","4000"],
          ["211","4000"],
          ["220","4600"],
          ["237","7100"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

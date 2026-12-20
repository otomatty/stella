import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["base"],
  "ordered": true,
  "hint": "絞り込んだ後の先頭と、件数の境目に並ぶ行を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["103","4500"],
          ["101","3000"]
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
          ["208","5000"],
          ["207","4999"]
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

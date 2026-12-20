import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["base"],
  "ordered": false,
  "hint": "下限、上限、状態を分け、すべてを満たすか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": [
          ["101"],
          ["102"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": []
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["parcels"],
  "ordered": false,
  "hint": "下限、上限、状態を分け、すべてを満たすか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["slip_no","area","weight"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["007","東","500"],
          ["018","南","800"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["slip_no","area","weight"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["009","東","501"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["slip_no","area","weight"],
        "types": ["文字列","文字列","数値"],
        "rows": []
      }
    }
  ]
});

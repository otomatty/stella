import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["base"],
  "ordered": false,
  "hint": "ちょうど境界にある行を含めるか、値を一つずつ確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": [
          ["105"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": [
          ["219"],
          ["250"]
        ]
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

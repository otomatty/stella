import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["catalog","items_out"],
  "ordered": true,
  "hint": "どの番号でどの値が決まるのかを表から読み取りましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["checkout_id","item_id","name"],
        "types": ["数値","数値","文字列"],
        "rows": [
          ["1","1","カメラ"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["checkout_id","item_id","name"],
        "types": ["数値","数値","文字列"],
        "rows": [
          ["4","1","小型カメラ"],
          ["6","7","マイク"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["checkout_id","item_id","name"],
        "types": ["数値","数値","文字列"],
        "rows": []
      }
    }
  ]
});

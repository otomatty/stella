import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["trips","expenses"],
  "ordered": true,
  "hint": "内側の結果を取り出し、外側のどの行と照合するか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["trip_id","staff_id"],
        "types": ["数値","数値"],
        "rows": [
          ["42","4"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["trip_id","staff_id"],
        "types": ["数値","数値"],
        "rows": [
          ["12","6"],
          ["18","5"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["trip_id","staff_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

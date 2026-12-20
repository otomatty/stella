import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["bikes"],
  "ordered": false,
  "hint": "どちらの候補にも共通の条件がかかっていますか。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["bike_id","station"],
        "types": ["数値","文字列"],
        "rows": [
          ["1","東"],
          ["2","西"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["bike_id","station"],
        "types": ["数値","文字列"],
        "rows": [
          ["17","西"],
          ["19","東"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["bike_id","station"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

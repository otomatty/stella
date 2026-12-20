import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["visits"],
  "ordered": true,
  "hint": "日付の意味と日本時間の月の始まり、翌月初の直前を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["visit_id","member_id"],
        "types": ["数値","数値"],
        "rows": [
          ["1","2"],
          ["2","1"],
          ["3","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["visit_id","member_id"],
        "types": ["数値","数値"],
        "rows": [
          ["6","3"],
          ["7","7"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["visit_id","member_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

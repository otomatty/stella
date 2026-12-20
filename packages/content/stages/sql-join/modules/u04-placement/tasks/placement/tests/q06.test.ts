import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["offices","trips"],
  "ordered": true,
  "hint": "残す人を選ぶ条件と、対応させる取引を選ぶ条件を分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["office_id","trips"],
        "types": ["数値","数値"],
        "rows": [
          ["1","2"],
          ["2","1"],
          ["3","0"],
          ["4","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["office_id","trips"],
        "types": ["数値","数値"],
        "rows": [
          ["1","2"],
          ["3","0"],
          ["7","1"],
          ["9","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["office_id","trips"],
        "types": ["数値","数値"],
        "rows": [
          ["1","0"],
          ["2","0"],
          ["3","0"],
          ["4","0"]
        ]
      }
    }
  ]
});

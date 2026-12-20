import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["branches","loans","books"],
  "ordered": true,
  "hint": "1回の処理、明細の1行、数量がいくつずつあるか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["branch_id","loans","books"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","2","3"],
          ["2","0","0"],
          ["3","0","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["branch_id","loans","books"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","0","0"],
          ["4","1","3"],
          ["8","2","2"],
          ["9","0","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["branch_id","loans","books"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","0","0"],
          ["2","0","0"],
          ["3","0","0"]
        ]
      }
    }
  ]
});

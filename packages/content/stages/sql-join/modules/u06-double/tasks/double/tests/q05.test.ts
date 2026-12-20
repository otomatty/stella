import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["offices","trips","expenses"],
  "ordered": true,
  "hint": "1回の処理、明細の1行、数量がいくつずつあるか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["office_id","trips","expenses"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","2","2"],
          ["2","2","2"],
          ["3","1","1"],
          ["4","0","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["office_id","trips","expenses"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","2","3"],
          ["3","1","1"],
          ["7","3","2"],
          ["9","0","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["office_id","trips","expenses"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","0","0"],
          ["2","0","0"],
          ["3","0","0"],
          ["4","0","0"]
        ]
      }
    }
  ]
});

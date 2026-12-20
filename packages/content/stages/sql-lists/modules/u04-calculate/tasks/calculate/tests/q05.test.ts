import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["shifts"],
  "ordered": true,
  "hint": "単位と計算の順、整数の割り算で小数が消えていないかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["shift_id","hours"],
        "types": ["数値","数値"],
        "rows": [
          ["1","1"],
          ["2","2"],
          ["3","2"],
          ["4","1.5"],
          ["7","3"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["shift_id","hours"],
        "types": ["数値","数値"],
        "rows": [
          ["1","1.25"],
          ["3","2"],
          ["6","2"],
          ["7","1"],
          ["8","2.1666666666666667"],
          ["9","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["shift_id","hours"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

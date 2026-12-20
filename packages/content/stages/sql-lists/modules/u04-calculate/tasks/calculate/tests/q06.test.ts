import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["shifts"],
  "ordered": true,
  "hint": "単位と計算の順、整数の割り算で小数が消えていないかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["shift_id","per_job"],
        "types": ["数値","数値"],
        "rows": [
          ["1","180"],
          ["2","250"],
          ["3","228.6"],
          ["4","250"],
          ["7","163.6"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["shift_id","per_job"],
        "types": ["数値","数値"],
        "rows": [
          ["1","100"],
          ["3","320"],
          ["6","375"],
          ["7","166.7"],
          ["8","216.4"],
          ["9","400"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["shift_id","per_job"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

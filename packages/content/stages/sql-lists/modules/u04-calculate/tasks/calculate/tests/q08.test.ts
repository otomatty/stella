import { checkSql } from "./check";

checkSql("q08", {
  "tables": ["quotes"],
  "ordered": true,
  "hint": "単位と計算の順、整数の割り算で小数が消えていないかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["quote_id","total","unit_price"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["4","1000","333.3"],
          ["6","2005","250.6"],
          ["8","1500","375"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["quote_id","total","unit_price"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["3","3101","387.6"],
          ["5","1001","333.7"],
          ["9","1800","257.1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["quote_id","total","unit_price"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["parcels"],
  "ordered": true,
  "hint": "単位と計算の順、整数の割り算で小数が消えていないかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["slip_no","estimate"],
        "types": ["文字列","数値"],
        "rows": [
          ["007","1400"],
          ["011","800"],
          ["012","1600"],
          ["018","1400"],
          ["022","1200"],
          ["105","400"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["slip_no","estimate"],
        "types": ["文字列","数値"],
        "rows": [
          ["001","1600"],
          ["002","1402"],
          ["003","1398"],
          ["004","1400"],
          ["009","1400"],
          ["012","800"],
          ["018","1400"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["slip_no","estimate"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

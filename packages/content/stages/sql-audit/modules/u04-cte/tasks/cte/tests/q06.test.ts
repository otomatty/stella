import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["trips","expenses"],
  "ordered": true,
  "hint": "各途中結果が1件につき1行か、複数の内訳に同じ費用を足していないかを調べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["trip_id","expenses","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["41","1600","2100"],
          ["42","0","500"],
          ["43","500","800"],
          ["45","500","1000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["trip_id","expenses","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["12","0","300"],
          ["18","0","400"],
          ["19","2300","2900"],
          ["24","1400","2100"],
          ["31","500","1100"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["trip_id","expenses","total"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

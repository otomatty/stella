import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["dispatches","boxes"],
  "ordered": true,
  "hint": "各途中結果が1件につき1行か、複数の内訳に同じ費用を足していないかを調べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["slip_id","boxes","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","2","1200"],
          ["2","1","800"],
          ["3","0","300"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["slip_id","boxes","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["8","3","400"],
          ["12","0","500"],
          ["18","2","1500"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["slip_id","boxes","total"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

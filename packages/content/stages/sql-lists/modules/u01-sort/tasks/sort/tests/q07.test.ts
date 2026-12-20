import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["queue"],
  "ordered": true,
  "hint": "どの列で先に比べ、同じ値のときはどの列を使うか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["repair_id","priority"],
        "types": ["数値","数値"],
        "rows": [
          ["5","2"],
          ["10","2"],
          ["7","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["repair_id","priority"],
        "types": ["数値","数値"],
        "rows": [
          ["21","4"],
          ["29","4"],
          ["42","4"],
          ["31","3"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["repair_id","priority"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

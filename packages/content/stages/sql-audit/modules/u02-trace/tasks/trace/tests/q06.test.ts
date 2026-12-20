import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["trips","expenses"],
  "ordered": true,
  "hint": "結合の前後で同じ番号の行が何件に増えたかを見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["trip_id","copies","extra"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["41","2","500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["trip_id","copies","extra"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["19","3","1200"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["trip_id","copies","extra"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

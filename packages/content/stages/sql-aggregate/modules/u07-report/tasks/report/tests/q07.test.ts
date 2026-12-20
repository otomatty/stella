import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["donations"],
  "ordered": false,
  "hint": "対象を番号で数え直し、人数と商品代金を別々に照合しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["gifts","people","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["3","2","3200"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["gifts","people","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["3","2","4000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["gifts","people","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["0","0","0"]
        ]
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["lab"],
  "ordered": false,
  "hint": "同額の別記録、値がない行、0件の合計の扱いを確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["shortest","longest","mean"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["0","60","40"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["shortest","longest","mean"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["21","92","67.7"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["shortest","longest","mean"],
        "types": ["数値","数値","数値"],
        "rows": [
          [null,null,null]
        ]
      }
    }
  ]
});

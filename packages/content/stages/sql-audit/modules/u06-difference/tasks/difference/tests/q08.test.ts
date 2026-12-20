import { checkSql } from "./check";

checkSql("q08", {
  "tables": ["policies","members_log"],
  "ordered": false,
  "hint": "明細と注文それぞれで金額を積み上げ、差が出た番号を調べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["policies","entries","people","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["2","3","2","1600"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["policies","entries","people","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["3","5","3","1300"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["policies","entries","people","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["0","0","0","0"]
        ]
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["payments"],
  "ordered": true,
  "hint": "日付の意味と日本時間の月の始まり、翌月初の直前を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["payment_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["9","1200"],
          ["15","1200"],
          ["7","1200"],
          ["11","2500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["payment_id","amount"],
        "types": ["数値","数値"],
        "rows": [
          ["14","1000"],
          ["19","999"],
          ["24","1000"],
          ["5","4000"],
          ["16","4000"],
          ["8","1000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["payment_id","amount"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

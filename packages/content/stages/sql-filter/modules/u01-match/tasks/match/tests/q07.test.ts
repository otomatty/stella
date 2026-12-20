import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["desks"],
  "ordered": false,
  "hint": "読む表と、引用符で囲む状態の文字を確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["counter","ticket_no"],
        "types": ["文字列","文字列"],
        "rows": [
          ["西","007"],
          ["北","009"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["counter","ticket_no"],
        "types": ["文字列","文字列"],
        "rows": [
          ["南","005"],
          ["東","003"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["counter","ticket_no"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

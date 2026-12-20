import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["posts","reviews"],
  "ordered": false,
  "hint": "同じ時刻の訂正、履歴なし、同じ人の複数予約を照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["works","people"],
        "types": ["数値","数値"],
        "rows": [
          ["2","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["works","people"],
        "types": ["数値","数値"],
        "rows": [
          ["2","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["works","people"],
        "types": ["数値","数値"],
        "rows": [
          ["0","0"]
        ]
      }
    }
  ]
});

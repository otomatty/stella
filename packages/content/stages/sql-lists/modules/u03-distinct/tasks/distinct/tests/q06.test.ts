import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["circulation"],
  "ordered": true,
  "hint": "同じ人か、同じ注文か、同じ列の組かを区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["member_id","genre"],
        "types": ["数値","文字列"],
        "rows": [
          ["2","旅行"],
          ["3","文学"],
          ["5","自然"],
          ["10","自然"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["member_id","genre"],
        "types": ["数値","文字列"],
        "rows": [
          ["2","文学"],
          ["3","旅行"],
          ["3","自然"],
          ["8","旅行"],
          ["8","自然"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["member_id","genre"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

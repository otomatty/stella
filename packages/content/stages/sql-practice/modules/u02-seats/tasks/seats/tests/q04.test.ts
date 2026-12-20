import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["attendance"],
  "ordered": true,
  "hint": "席は有効な予約、出席は最後の記録で数えましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["booking_id","result"],
        "types": ["数値","文字列"],
        "rows": [
          ["201","出席"],
          ["202","欠席"],
          ["203","出席"],
          ["205","出席"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["booking_id","result"],
        "types": ["数値","文字列"],
        "rows": [
          ["201","欠席"],
          ["203","出席"],
          ["204","出席"],
          ["207","出席"],
          ["208","欠席"],
          ["211","出席"],
          ["212","出席"],
          ["213","出席"],
          ["214","出席"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["booking_id","result"],
        "types": ["数値","文字列"],
        "rows": []
      }
    },
    {
      "key": "missing",
      "title": "履歴がある予約だけを残し、同じ予約の最新の出欠を返す",
      "result": {
        "names": ["booking_id","result"],
        "types": ["数値","文字列"],
        "rows": [
          ["202","欠席"],
          ["205","出席"]
        ]
      }
    }
  ]
});

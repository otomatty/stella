import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["sessions","bookings"],
  "ordered": true,
  "hint": "席は有効な予約、出席は最後の記録で数えましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["session_id","capacity","active"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["11","3","2"],
          ["12","2","1"],
          ["13","2","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["session_id","capacity","active"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["11","2","2"],
          ["12","3","2"],
          ["13","2","0"],
          ["16","3","1"],
          ["17","1","0"],
          ["19","8","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["session_id","capacity","active"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["11","3","0"],
          ["12","2","0"],
          ["13","2","0"]
        ]
      }
    }
  ]
});

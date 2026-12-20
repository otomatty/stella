import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["trips","offices"],
  "ordered": true,
  "hint": "記録がない人も残り、対応しない行を1件と数えていないか見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["office_id","name","trips"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","東","2"],
          ["2","西","2"],
          ["3","南","1"],
          ["4","北","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["office_id","name","trips"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","中央","2"],
          ["3","本社","1"],
          ["7","中央","3"],
          ["9","東","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["office_id","name","trips"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","東","0"],
          ["2","西","0"],
          ["3","南","0"],
          ["4","北","0"]
        ]
      }
    }
  ]
});

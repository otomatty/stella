import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["authors","titles"],
  "ordered": true,
  "hint": "記録がない人も残り、対応しない行を1件と数えていないか見ましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["author_id","name","books","pages"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","林","2","220"],
          ["2","森","0","0"],
          ["3","原","1","200"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["author_id","name","books","pages"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","森","1","100"],
          ["6","森","2","200"],
          ["9","岡","0","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["author_id","name","books","pages"],
        "types": ["数値","文字列","数値","数値"],
        "rows": []
      }
    }
  ]
});

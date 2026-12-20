import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["clubs","applications"],
  "ordered": true,
  "hint": "残す人を選ぶ条件と、対応させる取引を選ぶ条件を分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["club_id","name","accepted"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","美術","2"],
          ["2","英語","0"],
          ["4","音楽","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["club_id","name","accepted"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["4","茶道","1"],
          ["6","音楽","0"],
          ["9","将棋","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["club_id","name","accepted"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    }
  ]
});

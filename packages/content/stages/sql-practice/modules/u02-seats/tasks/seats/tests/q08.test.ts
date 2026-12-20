import { checkSql } from "./check";

checkSql("q08", {
  "tables": ["buses","reserved"],
  "ordered": true,
  "hint": "席は有効な予約、出席は最後の記録で数えましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["bus_id","seats","pct"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","1","66.7"],
          ["2","0","100"],
          ["3","4","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["bus_id","seats","pct"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["8","1","0"],
          ["9","6","0"],
          ["17","0","100"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["bus_id","seats","pct"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["sessions","bookings","attendance"],
  "ordered": true,
  "hint": "席は有効な予約、出席は最後の記録で数えましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["format","present","pct"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["オンライン","1","100"],
          ["集合","1","50"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["format","present","pct"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["オンライン","1","50"],
          ["集合","2","66.7"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["format","present","pct"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["オンライン","0",null],
          ["集合","0",null]
        ]
      }
    },
    {
      "key": "missing",
      "title": "出欠記録がない有効予約も分母に残す",
      "result": {
        "names": ["format","present","pct"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["オンライン","0","0"],
          ["集合","0","0"]
        ]
      }
    }
  ]
});

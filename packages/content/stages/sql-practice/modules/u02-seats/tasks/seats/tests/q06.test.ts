import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["sessions","bookings","attendance"],
  "ordered": true,
  "hint": "席は有効な予約、出席は最後の記録で数えましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["room","active","present","pct"],
        "types": ["文字列","数値","数値","数値"],
        "rows": [
          ["A","3","2","66.7"],
          ["B","0","0",null]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["room","active","present","pct"],
        "types": ["文字列","数値","数値","数値"],
        "rows": [
          ["A","5","3","60"],
          ["B","0","0",null],
          ["C","0","0",null],
          ["D","0","0",null]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["room","active","present","pct"],
        "types": ["文字列","数値","数値","数値"],
        "rows": [
          ["A","0","0",null],
          ["B","0","0",null]
        ]
      }
    },
    {
      "key": "missing",
      "title": "出欠記録がない有効予約も分母に残す",
      "result": {
        "names": ["room","active","present","pct"],
        "types": ["文字列","数値","数値","数値"],
        "rows": [
          ["A","3","0","0"],
          ["B","0","0",null]
        ]
      }
    }
  ]
});

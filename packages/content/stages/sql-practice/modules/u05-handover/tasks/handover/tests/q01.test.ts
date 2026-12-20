import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["sessions"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["session_id","room","format"],
        "types": ["数値","文字列","文字列"],
        "rows": [
          ["12","A","オンライン"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["session_id","room","format"],
        "types": ["数値","文字列","文字列"],
        "rows": [
          ["12","A","オンライン"],
          ["19","D","オンライン"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "対象月が集合だけなら、前年4月のオンライン開催を含めず0行になる",
      "result": {
        "names": ["session_id","room","format"],
        "types": ["数値","文字列","文字列"],
        "rows": []
      }
    }
  ]
});

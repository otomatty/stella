import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["items"],
  "ordered": false,
  "hint": "どちらの候補にも共通の条件がかかっていますか。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code"],
        "types": ["文字列"],
        "rows": [
          ["001"],
          ["002"],
          ["010"],
          ["011"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code"],
        "types": ["文字列"],
        "rows": [
          ["010"],
          ["013"],
          ["001"],
          ["102"],
          ["028"],
          ["201"],
          ["411"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code"],
        "types": ["文字列"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["items"],
  "ordered": false,
  "hint": "どちらの候補にも共通の条件がかかっていますか。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","category"],
        "types": ["文字列","文字列"],
        "rows": [
          ["105","食器"],
          ["201","雑貨"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","category"],
        "types": ["文字列","文字列"],
        "rows": [
          ["111","雑貨"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","category"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

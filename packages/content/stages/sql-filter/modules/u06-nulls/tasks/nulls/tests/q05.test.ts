import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["items"],
  "ordered": false,
  "hint": "値がない行と、0や空文字が入っている行を区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","note"],
        "types": ["文字列","文字列"],
        "rows": [
          ["010","新着"],
          ["105","限定"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","note"],
        "types": ["文字列","文字列"],
        "rows": [
          ["001","完売"],
          ["111","花"],
          ["201","限定"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","note"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

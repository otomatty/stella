import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["items"],
  "ordered": true,
  "hint": "絞り込んだ後の先頭と、件数の境目に並ぶ行を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","stock"],
        "types": ["文字列","数値"],
        "rows": [
          ["010","3"],
          ["105","5"],
          ["001","8"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","stock"],
        "types": ["文字列","数値"],
        "rows": [
          ["013","1"],
          ["201","2"],
          ["028","4"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","stock"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

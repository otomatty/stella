import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["items"],
  "ordered": false,
  "hint": "どちらの候補にも共通の条件がかかっていますか。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","name"],
        "types": ["文字列","文字列"],
        "rows": [
          ["001","青い鉛筆"],
          ["010","青い鳥"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","name"],
        "types": ["文字列","文字列"],
        "rows": [
          ["013","海の青い鳥"],
          ["102","青い海"],
          ["028","青いペン"],
          ["201","赤い箱"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","name"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

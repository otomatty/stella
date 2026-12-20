import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["items"],
  "ordered": true,
  "hint": "どの列で先に比べ、同じ値のときはどの列を使うか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","name","price"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["001","青い鉛筆","100"],
          ["010","青い鳥","800"],
          ["105","青いカップ","800"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","name","price"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["028","青いペン","100"],
          ["201","赤い箱","199"],
          ["111","青い花","200"],
          ["013","海の青い鳥","501"],
          ["102","青い海","1000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","name","price"],
        "types": ["文字列","文字列","数値"],
        "rows": []
      }
    }
  ]
});

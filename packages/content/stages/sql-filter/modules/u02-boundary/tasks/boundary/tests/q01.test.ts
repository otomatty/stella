import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["items"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["code","price"],
        "types": ["文字列","数値"],
        "rows": [
          ["010","800"],
          ["011","500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["code","price"],
        "types": ["文字列","数値"],
        "rows": [
          ["013","501"],
          ["102","1000"],
          ["411","999"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["code","price"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

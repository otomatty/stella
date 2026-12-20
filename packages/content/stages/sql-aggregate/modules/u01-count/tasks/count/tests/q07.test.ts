import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["support"],
  "ordered": false,
  "hint": "行そのものの数と、値のある行の数を比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["calls","finished"],
        "types": ["数値","数値"],
        "rows": [
          ["3","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["calls","finished"],
        "types": ["数値","数値"],
        "rows": [
          ["2","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["calls","finished"],
        "types": ["数値","数値"],
        "rows": [
          ["0","0"]
        ]
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["kits","parts"],
  "ordered": true,
  "hint": "1行に含まれる数量と、当時の単価を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["kit_id","name","units","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","標準","3","400"],
          ["2","予備","3","450"],
          ["3","試作","0","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["kit_id","name","units","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["7","点検","5","90"],
          ["8","初回","1","500"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["kit_id","name","units","total"],
        "types": ["数値","文字列","数値","数値"],
        "rows": []
      }
    }
  ]
});

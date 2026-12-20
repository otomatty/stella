import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["clinics","consults"],
  "ordered": true,
  "hint": "1回あたりの条件か合計の条件かを見直し、同名の別人も確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["clinic_id","name","visits","people"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","東","2","1"],
          ["2","西","1","1"],
          ["3","南","0","0"],
          ["4","北","0","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["clinic_id","name","visits","people"],
        "types": ["数値","文字列","数値","数値"],
        "rows": [
          ["1","東","0","0"],
          ["7","本院","2","2"],
          ["8","西","0","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["clinic_id","name","visits","people"],
        "types": ["数値","文字列","数値","数値"],
        "rows": []
      }
    }
  ]
});

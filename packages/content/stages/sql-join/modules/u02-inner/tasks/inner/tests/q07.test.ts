import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["makers","devices"],
  "ordered": true,
  "hint": "左右のどの番号を結んだか、元の行と対応させましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["device_id","name","price"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","山","2000"],
          ["2","森","2000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["device_id","name","price"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["3","風","5000"],
          ["8","川","2000"],
          ["9","川","2000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["device_id","name","price"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    }
  ]
});

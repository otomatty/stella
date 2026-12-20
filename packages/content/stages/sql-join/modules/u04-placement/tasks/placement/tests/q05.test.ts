import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "残す人を選ぶ条件と、対応させる取引を選ぶ条件を分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","name","n"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["2","井上","3"],
          ["3","上田","0"],
          ["4","大野","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","name","n"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["2","井上","4"],
          ["3","新田","0"],
          ["4","木谷","0"],
          ["5","青木","0"],
          ["6","高井","0"],
          ["9","森","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","name","n"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    }
  ]
});

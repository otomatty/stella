import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "残す人を選ぶ条件と、対応させる取引を選ぶ条件を分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["1","10000"],
          ["2","18300"],
          ["3","0"],
          ["4","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["1","9999"],
          ["2","19300"],
          ["3","0"],
          ["4","0"],
          ["5","6000"],
          ["6","0"],
          ["9","8000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","total"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

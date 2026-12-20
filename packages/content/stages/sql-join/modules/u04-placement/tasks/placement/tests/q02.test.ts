import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["customers","orders"],
  "ordered": true,
  "hint": "残す人を選ぶ条件と、対応させる取引を選ぶ条件を分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","order_id"],
        "types": ["数値","数値"],
        "rows": [
          ["1","101"],
          ["1","102"],
          ["1","106"],
          ["2","103"],
          ["2","105"],
          ["2","107"],
          ["2","109"],
          ["3",null],
          ["4",null]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","order_id"],
        "types": ["数値","数値"],
        "rows": [
          ["1","101"],
          ["1","102"],
          ["1","106"],
          ["2","103"],
          ["2","220"],
          ["2","234"],
          ["2","237"],
          ["3",null],
          ["4",null],
          ["5","215"],
          ["5","216"],
          ["5","217"],
          ["6",null],
          ["9","206"],
          ["9","211"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","order_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

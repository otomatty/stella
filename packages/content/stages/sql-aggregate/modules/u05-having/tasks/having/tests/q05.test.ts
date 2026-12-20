import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["parcels"],
  "ordered": true,
  "hint": "1件ずつ調べる条件と、合計してから調べる条件を切り分けましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["area","n","total"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["東","2","1700"],
          ["西","2","1200"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["area","n","total"],
        "types": ["文字列","数値","数値"],
        "rows": [
          ["東","3","2499"],
          ["西","2","1300"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["area","n","total"],
        "types": ["文字列","数値","数値"],
        "rows": []
      }
    }
  ]
});

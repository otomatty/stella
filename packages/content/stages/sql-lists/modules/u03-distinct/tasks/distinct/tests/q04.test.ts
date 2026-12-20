import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["parcels"],
  "ordered": true,
  "hint": "同じ人か、同じ注文か、同じ列の組かを区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["area","service"],
        "types": ["文字列","文字列"],
        "rows": [
          ["北","普通"],
          ["南","速達"],
          ["東","普通"],
          ["東","速達"],
          ["西","普通"],
          ["西","速達"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["area","service"],
        "types": ["文字列","文字列"],
        "rows": [
          ["北","速達"],
          ["南","普通"],
          ["東","普通"],
          ["東","速達"],
          ["西","普通"],
          ["西","速達"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["area","service"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

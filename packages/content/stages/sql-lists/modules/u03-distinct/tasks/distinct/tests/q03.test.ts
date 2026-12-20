import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["parcels"],
  "ordered": true,
  "hint": "同じ人か、同じ注文か、同じ列の組かを区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["fee"],
        "types": ["数値"],
        "rows": [
          ["300"],
          ["500"],
          ["700"],
          ["800"],
          ["900"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["fee"],
        "types": ["数値"],
        "rows": [
          ["500"],
          ["799"],
          ["800"],
          ["801"],
          ["900"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["fee"],
        "types": ["数値"],
        "rows": []
      }
    }
  ]
});

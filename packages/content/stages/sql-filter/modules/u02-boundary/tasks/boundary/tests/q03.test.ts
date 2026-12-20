import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["parcels"],
  "ordered": false,
  "hint": "ちょうど境界にある行を含めるか、値を一つずつ確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["slip_no","weight"],
        "types": ["文字列","数値"],
        "rows": [
          ["007","500"],
          ["011","499"],
          ["022","300"],
          ["105","200"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["slip_no","weight"],
        "types": ["文字列","数値"],
        "rows": [
          ["002","500"],
          ["003","499"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["slip_no","weight"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

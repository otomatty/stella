import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["parcels"],
  "ordered": false,
  "hint": "ちょうど境界にある行を含めるか、値を一つずつ確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["fee","slip_no"],
        "types": ["数値","文字列"],
        "rows": [
          ["500","011"],
          ["700","022"],
          ["300","105"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["fee","slip_no"],
        "types": ["数値","文字列"],
        "rows": [
          ["500","012"],
          ["799","003"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["fee","slip_no"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

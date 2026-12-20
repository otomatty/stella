import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["parcels"],
  "ordered": false,
  "hint": "値がない行と、0や空文字が入っている行を区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["slip_no","area"],
        "types": ["文字列","文字列"],
        "rows": [
          ["012","東"],
          ["022","西"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["slip_no","area"],
        "types": ["文字列","文字列"],
        "rows": [
          ["004","西"],
          ["009","東"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["slip_no","area"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

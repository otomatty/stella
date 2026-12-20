import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["parcels"],
  "ordered": false,
  "hint": "どちらの候補にも共通の条件がかかっていますか。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["area","slip_no"],
        "types": ["文字列","文字列"],
        "rows": [
          ["南","018"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["area","slip_no"],
        "types": ["文字列","文字列"],
        "rows": [
          ["南","002"],
          ["北","018"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["area","slip_no"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["parcels"],
  "ordered": false,
  "hint": "候補の範囲と、先頭だけか途中の文字も探すかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["slip_no","fee"],
        "types": ["文字列","数値"],
        "rows": [
          ["007","800"],
          ["011","500"],
          ["012","900"],
          ["022","700"],
          ["105","300"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["slip_no","fee"],
        "types": ["文字列","数値"],
        "rows": [
          ["012","500"],
          ["004","800"],
          ["009","800"],
          ["003","799"],
          ["001","900"],
          ["018","800"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["slip_no","fee"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

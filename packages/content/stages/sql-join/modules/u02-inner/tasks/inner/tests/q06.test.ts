import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["trips","offices"],
  "ordered": true,
  "hint": "左右のどの番号を結んだか、元の行と対応させましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["trip_id","name","allowance"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["41","東","500"],
          ["43","西","300"],
          ["42","東","500"],
          ["45","西","500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["trip_id","name","allowance"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["24","本社","700"],
          ["12","中央","300"],
          ["19","中央","600"],
          ["31","中央","600"],
          ["18","中央","400"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["trip_id","name","allowance"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    }
  ]
});

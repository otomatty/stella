import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["readings"],
  "ordered": true,
  "hint": "絞り込んだ後の先頭と、件数の境目に並ぶ行を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["reading_id","level"],
        "types": ["数値","数値"],
        "rows": [
          ["2","45"],
          ["7","45"],
          ["3","30"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["reading_id","level"],
        "types": ["数値","数値"],
        "rows": [
          ["1","45"],
          ["11","40"],
          ["3","30"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["reading_id","level"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

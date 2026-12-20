import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["windows","cases","case_log"],
  "ordered": true,
  "hint": "対象の期間、最後の状態、0件でも報告に残すものを確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["window_id","name","resolved"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","東","1"],
          ["2","西","0"],
          ["3","南","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["window_id","name","resolved"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","東","0"],
          ["4","南","0"],
          ["5","西","2"],
          ["7","中央","0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["window_id","name","resolved"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","東","0"],
          ["2","西","0"],
          ["3","南","0"]
        ]
      }
    }
  ]
});

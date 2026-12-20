import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["old_list","new_list"],
  "ordered": true,
  "hint": "左右の一覧のどちらが基準か、同じ行をいくつ残すか見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["entry_id","n"],
        "types": ["数値","数値"],
        "rows": [
          ["1","1"],
          ["2","3"],
          ["3","2"],
          ["4","1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["entry_id","n"],
        "types": ["数値","数値"],
        "rows": [
          ["3","1"],
          ["5","1"],
          ["7","1"],
          ["8","3"],
          ["9","5"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["entry_id","n"],
        "types": ["数値","数値"],
        "rows": []
      }
    }
  ]
});

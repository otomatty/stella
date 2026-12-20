import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["old_list","new_list"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["entry_id","n"],
        "types": ["数値","数値"],
        "rows": [
          ["1","1"],
          ["2","2"],
          ["3","1"]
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
          ["5","1"],
          ["7","1"],
          ["8","1"],
          ["9","3"]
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

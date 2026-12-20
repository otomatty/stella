import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["entries"],
  "ordered": false,
  "hint": "値がない行と、0や空文字が入っている行を区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["entry_id"],
        "types": ["数値"],
        "rows": [
          ["34"],
          ["35"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["entry_id"],
        "types": ["数値"],
        "rows": [
          ["18"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["entry_id"],
        "types": ["数値"],
        "rows": []
      }
    }
  ]
});

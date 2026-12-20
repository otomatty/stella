import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["repairs_log"],
  "ordered": true,
  "hint": "月初と月末、同額の順、必要な全件が残っているか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["job_no","charge"],
        "types": ["文字列","数値"],
        "rows": [
          ["041","2500"],
          ["005","2000"],
          ["012","2000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["job_no","charge"],
        "types": ["文字列","数値"],
        "rows": [
          ["005","5000"],
          ["001","2000"],
          ["014","2000"],
          ["016","2000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["job_no","charge"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

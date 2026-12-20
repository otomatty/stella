import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["classes","signups"],
  "ordered": true,
  "hint": "申込日と開催日を区別し、必要な列だけを予約ごとに並べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["room","class_id","entry_id","name"],
        "types": ["文字列","数値","数値","文字列"],
        "rows": [
          ["東","1","14","森"],
          ["西","2","13","森"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["room","class_id","entry_id","name"],
        "types": ["文字列","数値","数値","文字列"],
        "rows": [
          ["東","4","7","南"],
          ["東","4","18","南"],
          ["西","6","6","山"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["room","class_id","entry_id","name"],
        "types": ["文字列","数値","数値","文字列"],
        "rows": []
      }
    }
  ]
});

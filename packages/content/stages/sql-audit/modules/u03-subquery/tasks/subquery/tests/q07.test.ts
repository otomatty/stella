import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["pets","shots"],
  "ordered": true,
  "hint": "内側の結果を取り出し、外側のどの行と照合するか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["pet_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["2","シロ"],
          ["3","ミケ"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["pet_id","name"],
        "types": ["数値","文字列"],
        "rows": [
          ["7","シロ"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["pet_id","name"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

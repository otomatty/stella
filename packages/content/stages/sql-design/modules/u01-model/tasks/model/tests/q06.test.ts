import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["fees","historic"],
  "ordered": true,
  "hint": "どの番号でどの値が決まるのかを表から読み取りましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["contract_id","label","total"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","入門","3000"],
          ["2","応用","1800"],
          ["3","入門","4800"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["contract_id","label","total"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["5","基礎","3800"],
          ["7","現場","4000"],
          ["8","入門","2800"],
          ["12","入門","5600"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["contract_id","label","total"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    }
  ]
});

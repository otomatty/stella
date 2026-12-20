import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["claims"],
  "ordered": false,
  "hint": "元の票から対象の番号に印を付け、金額が同じ別の行も確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["claim_no","yen"],
        "types": ["文字列","数値"],
        "rows": [
          ["018","5000"],
          ["017","5000"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["claim_no","yen"],
        "types": ["文字列","数値"],
        "rows": [
          ["041","5001"],
          ["077","5000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["claim_no","yen"],
        "types": ["文字列","数値"],
        "rows": []
      }
    }
  ]
});

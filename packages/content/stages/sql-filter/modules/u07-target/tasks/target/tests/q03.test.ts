import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["base"],
  "ordered": false,
  "hint": "元の票から対象の番号に印を付け、金額が同じ別の行も確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": [
          ["101"],
          ["102"],
          ["103"],
          ["104"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": [
          ["267"],
          ["215"],
          ["205"],
          ["218"],
          ["208"],
          ["207"],
          ["230"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id"],
        "types": ["数値"],
        "rows": []
      }
    }
  ]
});

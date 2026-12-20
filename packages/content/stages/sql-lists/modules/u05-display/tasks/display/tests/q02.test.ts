import { checkSql } from "./check";

checkSql("q02", {
  "tables": ["base"],
  "ordered": true,
  "hint": "未登録と0の行を別々に見て、条件を上からたどりましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","label"],
        "types": ["数値","文字列"],
        "rows": [
          ["101","対象"],
          ["102","対象"],
          ["103","対象"],
          ["104","対象"],
          ["105","対象外"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","label"],
        "types": ["数値","文字列"],
        "rows": [
          ["205","対象"],
          ["207","対象"],
          ["208","対象"],
          ["215","対象"],
          ["218","対象"],
          ["219","対象外"],
          ["230","対象"],
          ["250","対象外"],
          ["267","対象"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","label"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

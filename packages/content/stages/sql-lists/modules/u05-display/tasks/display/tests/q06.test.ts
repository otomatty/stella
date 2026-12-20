import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "未登録と0の行を別々に見て、条件を上からたどりましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","coupon_label"],
        "types": ["数値","文字列"],
        "rows": [
          ["101","X1"],
          ["102","利用なし"],
          ["103","X1"],
          ["105","利用なし"],
          ["106","X2"],
          ["107","利用なし"],
          ["109","利用なし"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","coupon_label"],
        "types": ["数値","文字列"],
        "rows": [
          ["101","利用なし"],
          ["102","Q2"],
          ["103","利用なし"],
          ["106","Q3"],
          ["206","Q5"],
          ["211","Q5"],
          ["215","Q1"],
          ["216","Q3"],
          ["217","利用なし"],
          ["220","利用なし"],
          ["234","利用なし"],
          ["237","Q4"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","coupon_label"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

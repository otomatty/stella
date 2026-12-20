import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "月初と月末、同額の順、必要な全件が残っているか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["102","1"],
          ["103","2"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["103","2"],
          ["106","1"],
          ["206","9"],
          ["211","9"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": []
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["102","1"],
          ["103","2"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["103","2"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["order_id","customer_id"],
        "types": ["数値","数値"],
        "rows": [
          ["101","1"],
          ["102","1"],
          ["103","2"],
          ["106","1"]
        ]
      }
    }
  ]
});

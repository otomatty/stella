import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["orders"],
  "ordered": true,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["1","102","3000"],
          ["2","103","4500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["1","106","4000"],
          ["2","103","4500"],
          ["9","206","4000"],
          ["9","211","4000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["1","102","3000"],
          ["2","103","4500"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["2","103","4500"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["customer_id","order_id","amount"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","101","3000"],
          ["1","102","3000"],
          ["1","106","4000"],
          ["2","103","4500"]
        ]
      }
    }
  ]
});

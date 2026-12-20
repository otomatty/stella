import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "対象を番号で数え直し、人数と商品代金を別々に照合しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","2","6000"],
          ["2","2","7300"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","3","9999"],
          ["5","3","6000"],
          ["9","2","8000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": []
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","2","6000"],
          ["2","2","7300"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["2","2","7300"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["customer_id","orders","total"],
        "types": ["数値","数値","数値"],
        "rows": [
          ["1","3","10000"],
          ["2","2","7300"]
        ]
      }
    }
  ]
});

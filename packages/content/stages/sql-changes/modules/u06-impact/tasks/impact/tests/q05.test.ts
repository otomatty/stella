import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["corrected","lines"],
  "ordered": true,
  "hint": "変更後の同じ条件で再集計し、対象の人と翌月の数字を見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["order_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["103","4500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["order_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["103","4500"],
          ["106","4000"],
          ["206","4000"],
          ["211","4000"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["order_id","total"],
        "types": ["数値","数値"],
        "rows": []
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["order_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["103","4500"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["order_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["103","4500"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["order_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["103","4500"],
          ["106","4000"]
        ]
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["order_id","total"],
        "types": ["数値","数値"],
        "rows": [
          ["101","3000"],
          ["103","4500"]
        ]
      }
    }
  ]
});

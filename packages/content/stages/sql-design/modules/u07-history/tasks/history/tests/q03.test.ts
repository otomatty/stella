import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["corrected","lines","products"],
  "ordered": false,
  "hint": "現在価格を使う列と、購入時の単価を守る列を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["total"],
        "types": ["数値"],
        "rows": [
          ["7500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["total"],
        "types": ["数値"],
        "rows": [
          ["19500"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["total"],
        "types": ["数値"],
        "rows": [
          ["0"]
        ]
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["total"],
        "types": ["数値"],
        "rows": [
          ["7500"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["total"],
        "types": ["数値"],
        "rows": [
          ["7500"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["total"],
        "types": ["数値"],
        "rows": [
          ["11500"]
        ]
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["total"],
        "types": ["数値"],
        "rows": [
          ["7500"]
        ]
      }
    }
  ]
});

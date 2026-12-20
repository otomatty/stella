import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["orders","lines"],
  "ordered": false,
  "hint": "明細と注文それぞれで金額を積み上げ、差が出た番号を調べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["3","4","7","10500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["5","8","15","19500"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["0","0","0","0"]
        ]
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["3","4","7","10500"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["2","3","6","7500"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["4","5","11","14500"]
        ]
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["3","5","7","10500"]
        ]
      }
    },
    {
      "key": "discrepancy",
      "title": "代金と明細に差があるときも、依頼された方で計算できる",
      "result": {
        "names": ["orders","line_count","units","total"],
        "types": ["数値","数値","数値","数値"],
        "rows": [
          ["3","4","7","10800"]
        ]
      }
    }
  ]
});

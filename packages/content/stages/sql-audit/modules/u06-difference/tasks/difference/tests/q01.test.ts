import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["orders","total"],
        "types": ["数値","数値"],
        "rows": [
          ["3","10500"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["orders","total"],
        "types": ["数値","数値"],
        "rows": [
          ["5","19500"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["orders","total"],
        "types": ["数値","数値"],
        "rows": [
          ["0","0"]
        ]
      }
    },
    {
      "key": "tie",
      "title": "同額の登録順や列が増えても必要な列と順番を保つ",
      "result": {
        "names": ["orders","total"],
        "types": ["数値","数値"],
        "rows": [
          ["3","10500"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["orders","total"],
        "types": ["数値","数値"],
        "rows": [
          ["2","7500"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["orders","total"],
        "types": ["数値","数値"],
        "rows": [
          ["4","14500"]
        ]
      }
    }
  ]
});

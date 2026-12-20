import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["orders"],
  "ordered": false,
  "hint": "対象を番号で数え直し、人数と商品代金を別々に照合しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["total","shipping"],
        "types": ["数値","数値"],
        "rows": [
          ["10500","800"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["total","shipping"],
        "types": ["数値","数値"],
        "rows": [
          ["19500","700"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["total","shipping"],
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
        "names": ["total","shipping"],
        "types": ["数値","数値"],
        "rows": [
          ["10500","800"]
        ]
      }
    },
    {
      "key": "boundary",
      "title": "3,000円を1円下回るとき、対象が変わる",
      "result": {
        "names": ["total","shipping"],
        "types": ["数値","数値"],
        "rows": [
          ["7500","800"]
        ]
      }
    },
    {
      "key": "end",
      "title": "翌月初の支払いが前月末に移っても境界が正しい",
      "result": {
        "names": ["total","shipping"],
        "types": ["数値","数値"],
        "rows": [
          ["14500","1300"]
        ]
      }
    }
  ]
});

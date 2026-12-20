import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["entries"],
  "ordered": true,
  "hint": "未登録と0の行を別々に見て、条件を上からたどりましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["entry_id","result"],
        "types": ["数値","文字列"],
        "rows": [
          ["31","合格"],
          ["32","再挑戦"],
          ["33","合格"],
          ["34","未採点"],
          ["35","未採点"],
          ["36","合格"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["entry_id","result"],
        "types": ["数値","文字列"],
        "rows": [
          ["11","合格"],
          ["12","合格"],
          ["15","合格"],
          ["16","合格"],
          ["17","再挑戦"],
          ["18","未採点"],
          ["21","合格"],
          ["22","再挑戦"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["entry_id","result"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

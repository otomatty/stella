import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["meters"],
  "ordered": true,
  "hint": "未登録と0の行を別々に見て、条件を上からたどりましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["meter_id","label"],
        "types": ["数値","文字列"],
        "rows": [
          ["12","未使用"],
          ["13","使用あり"],
          ["14","使用あり"],
          ["15","不明"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["meter_id","label"],
        "types": ["数値","文字列"],
        "rows": [
          ["1","不明"],
          ["3","使用あり"],
          ["4","未使用"],
          ["5","未使用"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["meter_id","label"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

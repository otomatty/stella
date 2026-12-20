import { checkSql } from "./check";

checkSql("q01", {
  "tables": ["drafts"],
  "ordered": false,
  "hint": "列と表を選び、元の行と見比べましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["draft_id","code","state"],
        "types": ["数値","文字列","文字列"],
        "rows": [
          ["7","007","仮"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["draft_id","code","state"],
        "types": ["数値","文字列","文字列"],
        "rows": []
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["draft_id","code","state"],
        "types": ["数値","文字列","文字列"],
        "rows": []
      }
    }
  ]
});

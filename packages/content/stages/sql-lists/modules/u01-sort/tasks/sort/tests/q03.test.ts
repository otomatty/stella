import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["entries"],
  "ordered": true,
  "hint": "どの列で先に比べ、同じ値のときはどの列を使うか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["entry_id","course"],
        "types": ["数値","文字列"],
        "rows": [
          ["36","応用"],
          ["35","応用"],
          ["34","基礎"],
          ["33","応用"],
          ["32","基礎"],
          ["31","基礎"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["entry_id","course"],
        "types": ["数値","文字列"],
        "rows": [
          ["22","基礎"],
          ["21","応用"],
          ["18","基礎"],
          ["17","応用"],
          ["16","応用"],
          ["15","基礎"],
          ["12","応用"],
          ["11","基礎"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["entry_id","course"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

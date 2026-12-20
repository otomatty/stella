import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["inspections"],
  "ordered": false,
  "hint": "値がない行と、0や空文字が入っている行を区別しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["place","asset"],
        "types": ["文字列","文字列"],
        "rows": [
          ["大阪","015"],
          ["名古屋","018"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["place","asset"],
        "types": ["文字列","文字列"],
        "rows": [
          ["東京","105"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["place","asset"],
        "types": ["文字列","文字列"],
        "rows": []
      }
    }
  ]
});

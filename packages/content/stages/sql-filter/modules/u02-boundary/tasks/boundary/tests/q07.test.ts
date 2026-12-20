import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["batteries"],
  "ordered": false,
  "hint": "ちょうど境界にある行を含めるか、値を一つずつ確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["section","serial","level"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["本社","007","20"],
          ["支店","002","19"],
          ["支店","017","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["section","serial","level"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["本社","19","20"],
          ["本社","18","1"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["section","serial","level"],
        "types": ["文字列","文字列","数値"],
        "rows": []
      }
    }
  ]
});

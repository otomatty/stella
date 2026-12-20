import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["warehouses"],
  "ordered": false,
  "hint": "候補の範囲と、先頭だけか途中の文字も探すかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["area","slot","boxes"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["東","A-1","3"],
          ["西","A-2","4"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["area","slot","boxes"],
        "types": ["文字列","文字列","数値"],
        "rows": [
          ["西","A-12","0"],
          ["東","A-1","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["area","slot","boxes"],
        "types": ["文字列","文字列","数値"],
        "rows": []
      }
    }
  ]
});

import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["customers","orders","lines"],
  "ordered": true,
  "hint": "1回の処理、明細の1行、数量がいくつずつあるか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["customer_id","name","orders"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","青木","2"],
          ["2","井上","1"],
          ["3","上田","0"],
          ["4","大野","0"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["customer_id","name","orders"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","青木","2"],
          ["2","井上","1"],
          ["3","新田","0"],
          ["4","木谷","0"],
          ["5","青木","0"],
          ["6","高井","0"],
          ["9","森","2"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["customer_id","name","orders"],
        "types": ["数値","文字列","数値"],
        "rows": []
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "result": {
        "names": ["customer_id","name","orders"],
        "types": ["数値","文字列","数値"],
        "rows": [
          ["1","青木","2"],
          ["2","井上","1"],
          ["3","上田","0"],
          ["4","大野","0"]
        ]
      }
    }
  ]
});

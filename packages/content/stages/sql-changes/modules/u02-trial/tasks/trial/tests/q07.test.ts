import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["stockroom"],
  "ordered": false,
  "hint": "追加と検索、確定や取り消しの位置を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["11","010","0"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","005","0"],
                ["2","011","5"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["11","010","0"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["4","002","9"],
                ["2","004","1"],
                ["1","003","10"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "checks": {
        "outputs": [
          [
            {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["11","010","0"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          }
        ]
      }
    }
  ],
  "change": {
    "transaction": "ROLLBACK"
  }
});

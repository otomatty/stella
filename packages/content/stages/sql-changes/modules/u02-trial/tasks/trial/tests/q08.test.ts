import { checkSql } from "./check";

checkSql("q08", {
  "tables": ["tags"],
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
              "names": ["bin","tag_id","code"],
              "types": ["文字列","数値","文字列"],
              "rows": [
                ["南","20","020"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の tags を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM tags",
            "result": {
              "names": ["tag_id","code","bin"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["1","001","西"],
                ["2","002","東"],
                ["20","020","南"]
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
              "names": ["bin","tag_id","code"],
              "types": ["文字列","数値","文字列"],
              "rows": [
                ["南","20","020"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の tags を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM tags",
            "result": {
              "names": ["tag_id","code","bin"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["7","007","北"],
                ["6","006","北"],
                ["20","020","南"]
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
              "names": ["bin","tag_id","code"],
              "types": ["文字列","数値","文字列"],
              "rows": [
                ["南","20","020"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の tags を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM tags",
            "result": {
              "names": ["tag_id","code","bin"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["20","020","南"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "transaction": "COMMIT",
    "readAfter": true
  }
});

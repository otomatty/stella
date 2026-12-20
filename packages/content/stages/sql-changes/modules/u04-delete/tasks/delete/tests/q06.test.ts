import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["drafts","notes"],
  "ordered": false,
  "hint": "取消の記録を残すのか、仮の行を消すのか確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": [
                ["7"]
              ]
            }
          ],
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["8","008","確定"],
                ["9","014","仮"]
              ]
            }
          },
          {
            "label": "処理後の notes を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM notes",
            "result": {
              "names": ["note_id","draft_id","memo"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","9","確認中"]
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
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["11","011","仮"],
                ["7","072","保留"],
                ["8","008","仮"],
                ["39","007","確定"]
              ]
            }
          },
          {
            "label": "処理後の notes を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM notes",
            "result": {
              "names": ["note_id","draft_id","memo"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["2","11","見直し"]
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
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": []
            }
          },
          {
            "label": "処理後の notes を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM notes",
            "result": {
              "names": ["note_id","draft_id","memo"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          }
        ]
      }
    },
    {
      "key": "already",
      "title": "処理済み、または別の状態なら変更しない",
      "checks": {
        "outputs": [
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["8","008","確定"],
                ["7","007","確定"],
                ["9","014","仮"]
              ]
            }
          },
          {
            "label": "処理後の notes を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM notes",
            "result": {
              "names": ["note_id","draft_id","memo"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","9","確認中"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "protected",
      "title": "履歴で参照される仮登録は消さない",
      "checks": {
        "outputs": [
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["draft_id"],
              "types": ["数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["8","008","確定"],
                ["7","007","仮"],
                ["9","014","仮"]
              ]
            }
          },
          {
            "label": "処理後の notes を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM notes",
            "result": {
              "names": ["note_id","draft_id","memo"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","9","確認中"],
                ["11","7","要確認"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "twice": true
  }
});

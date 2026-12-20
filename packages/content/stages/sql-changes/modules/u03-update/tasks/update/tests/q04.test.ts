import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["drafts"],
  "ordered": false,
  "hint": "元の状態が違うときは更新を行わず、変更した行だけを返しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["7","007","確定"]
              ]
            }
          ],
          [
            {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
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
                ["9","014","仮"],
                ["7","007","確定"]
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
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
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
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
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
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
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
          }
        ]
      }
    }
  ],
  "change": {
    "twice": true
  }
});

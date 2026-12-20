import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["repairs"],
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
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["31","1200","見積済み"]
              ]
            }
          ],
          [
            {
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の repairs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM repairs",
            "result": {
              "names": ["repair_id","state","cost"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["32","依頼中","1000"],
                ["33","完了","900"],
                ["31","見積済み","1200"]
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
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の repairs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM repairs",
            "result": {
              "names": ["repair_id","state","cost"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["31","完了","1400"],
                ["38","依頼中","0"],
                ["36","完了","0"]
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
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の repairs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM repairs",
            "result": {
              "names": ["repair_id","state","cost"],
              "types": ["数値","文字列","数値"],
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
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          ],
          [
            {
              "names": ["repair_id","cost","state"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の repairs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM repairs",
            "result": {
              "names": ["repair_id","state","cost"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["31","依頼中","1000"],
                ["32","依頼中","1000"],
                ["33","完了","900"]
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

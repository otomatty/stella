import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["cleanups"],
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
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": [
                ["12","0"]
              ]
            }
          ],
          [
            {
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の cleanups を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM cleanups",
            "result": {
              "names": ["batch_id","state","rows_in_file"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["13","有効","4"],
                ["15","仮","2"]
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
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の cleanups を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM cleanups",
            "result": {
              "names": ["batch_id","state","rows_in_file"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["12","仮","1"],
                ["16","仮","0"],
                ["17","有効","0"]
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
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の cleanups を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM cleanups",
            "result": {
              "names": ["batch_id","state","rows_in_file"],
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
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": []
            }
          ],
          [
            {
              "names": ["batch_id","rows_in_file"],
              "types": ["数値","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の cleanups を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM cleanups",
            "result": {
              "names": ["batch_id","state","rows_in_file"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["12","有効","0"],
                ["13","有効","4"],
                ["15","仮","2"]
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

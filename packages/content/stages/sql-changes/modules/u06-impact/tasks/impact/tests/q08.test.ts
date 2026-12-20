import { checkSql } from "./check";

checkSql("q08", {
  "tables": ["campaign"],
  "ordered": true,
  "hint": "変更後の同じ条件で再集計し、対象の人と翌月の数字を見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["store_id","n","total"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","2","200"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の campaign を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM campaign",
            "result": {
              "names": ["entry_id","store_id","yen","state"],
              "types": ["数値","数値","数値","文字列"],
              "rows": [
                ["11","1","100","有効"],
                ["13","1","100","有効"],
                ["14","2","500","取消"],
                ["12","2","300","取消"]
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
              "names": ["store_id","n","total"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","1","100"],
                ["2","1","50"],
                ["3","1","500"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の campaign を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM campaign",
            "result": {
              "names": ["entry_id","store_id","yen","state"],
              "types": ["数値","数値","数値","文字列"],
              "rows": [
                ["11","1","100","有効"],
                ["12","3","200","取消"],
                ["18","2","50","有効"],
                ["20","3","500","有効"]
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
              "names": ["store_id","n","total"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の campaign を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM campaign",
            "result": {
              "names": ["entry_id","store_id","yen","state"],
              "types": ["数値","数値","数値","文字列"],
              "rows": []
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

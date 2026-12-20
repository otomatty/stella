import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["permits","permit_log"],
  "ordered": false,
  "hint": "変更したときだけ履歴が1件残り、途中で失敗したら一方だけ残らないか確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の permits を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permits",
            "result": {
              "names": ["permit_id","state","clerk"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","承認","5"],
                ["3","保留","8"],
                ["2","承認","8"]
              ]
            }
          },
          {
            "label": "処理後の permit_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permit_log",
            "result": {
              "names": ["log_id","permit_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","承認"],
                ["20","2","承認"]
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
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の permits を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permits",
            "result": {
              "names": ["permit_id","state","clerk"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","仮","9"],
                ["2","承認","7"],
                ["3","保留","5"]
              ]
            }
          },
          {
            "label": "処理後の permit_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permit_log",
            "result": {
              "names": ["log_id","permit_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["10","2","承認"]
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
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の permits を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permits",
            "result": {
              "names": ["permit_id","state","clerk"],
              "types": ["数値","文字列","数値"],
              "rows": []
            }
          },
          {
            "label": "処理後の permit_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permit_log",
            "result": {
              "names": ["log_id","permit_id","action"],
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
          [],
          []
        ],
        "observations": [
          {
            "label": "処理後の permits を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permits",
            "result": {
              "names": ["permit_id","state","clerk"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","承認","5"],
                ["2","取消","8"],
                ["3","保留","8"]
              ]
            }
          },
          {
            "label": "処理後の permit_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permit_log",
            "result": {
              "names": ["log_id","permit_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","承認"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "failure",
      "title": "途中の記録に失敗したら変更前の値を保つ",
      "checks": {
        "failure": "23514",
        "outputs": [
          []
        ],
        "observations": [
          {
            "label": "処理後の permits を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permits",
            "result": {
              "names": ["permit_id","state","clerk"],
              "types": ["数値","文字列","数値"],
              "rows": [
                ["1","承認","5"],
                ["2","保留","8"],
                ["3","保留","8"]
              ]
            }
          },
          {
            "label": "処理後の permit_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM permit_log",
            "result": {
              "names": ["log_id","permit_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","承認"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "twice": true,
    "transaction": "COMMIT"
  }
});

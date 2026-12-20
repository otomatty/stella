import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["returns_store","return_log"],
  "ordered": false,
  "hint": "元の番号、空席、最新の予約状態、履歴の件数を順に確かめましょう。",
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
            "label": "処理後の returns_store を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM returns_store",
            "result": {
              "names": ["loan_id","state","code"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["11","貸出中","012"],
                ["12","返却済み","013"],
                ["10","返却済み","008"]
              ]
            }
          },
          {
            "label": "処理後の return_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM return_log",
            "result": {
              "names": ["log_id","loan_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["3","12","返却"],
                ["20","10","返却"]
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
            "label": "処理後の returns_store を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM returns_store",
            "result": {
              "names": ["loan_id","state","code"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["10","紛失","018"],
                ["22","貸出中","001"],
                ["35","返却済み","004"]
              ]
            }
          },
          {
            "label": "処理後の return_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM return_log",
            "result": {
              "names": ["log_id","loan_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["7","35","返却"]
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
            "label": "処理後の returns_store を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM returns_store",
            "result": {
              "names": ["loan_id","state","code"],
              "types": ["数値","文字列","文字列"],
              "rows": []
            }
          },
          {
            "label": "処理後の return_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM return_log",
            "result": {
              "names": ["log_id","loan_id","action"],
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
            "label": "処理後の returns_store を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM returns_store",
            "result": {
              "names": ["loan_id","state","code"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["10","返却済み","008"],
                ["11","貸出中","012"],
                ["12","返却済み","013"]
              ]
            }
          },
          {
            "label": "処理後の return_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM return_log",
            "result": {
              "names": ["log_id","loan_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["3","12","返却"]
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
            "label": "処理後の returns_store を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM returns_store",
            "result": {
              "names": ["loan_id","state","code"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["10","貸出中","008"],
                ["11","貸出中","012"],
                ["12","返却済み","013"]
              ]
            }
          },
          {
            "label": "処理後の return_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM return_log",
            "result": {
              "names": ["log_id","loan_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["3","12","返却"]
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

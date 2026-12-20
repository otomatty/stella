import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["jobs","job_log"],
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["1","001","完了"],
                ["3","044","作業中"],
                ["2","032","作業中"]
              ]
            }
          },
          {
            "label": "処理後の job_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM job_log",
            "result": {
              "names": ["log_id","job_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","完了"],
                ["22","2","着手"]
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["2","017","保留"],
                ["13","011","待機"],
                ["7","032","待機"]
              ]
            }
          },
          {
            "label": "処理後の job_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM job_log",
            "result": {
              "names": ["log_id","job_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["6","7","受付"]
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": []
            }
          },
          {
            "label": "処理後の job_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM job_log",
            "result": {
              "names": ["log_id","job_id","action"],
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["1","001","完了"],
                ["2","032","完了"],
                ["3","044","作業中"]
              ]
            }
          },
          {
            "label": "処理後の job_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM job_log",
            "result": {
              "names": ["log_id","job_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","完了"]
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["1","001","完了"],
                ["2","032","待機"],
                ["3","044","作業中"]
              ]
            }
          },
          {
            "label": "処理後の job_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM job_log",
            "result": {
              "names": ["log_id","job_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","完了"]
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

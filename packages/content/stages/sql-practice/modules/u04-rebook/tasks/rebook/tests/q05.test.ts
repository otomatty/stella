import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["sessions","bookings","booking_log"],
  "ordered": false,
  "hint": "元の番号、空席、最新の予約状態、履歴の件数を順に確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","1"]
              ]
            }
          ],
          [
            {
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","1"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の sessions を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sessions",
            "result": {
              "names": ["session_id","room","held_on","capacity","format"],
              "types": ["数値","文字列","日付","数値","文字列"],
              "rows": [
                ["11","A","2026-04-03","3","集合"],
                ["12","A","2026-04-20","2","オンライン"],
                ["13","B","2026-04-21","2","集合"],
                ["14","B","2026-05-01","2","集合"]
              ]
            }
          },
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on"],
              "types": ["数値","数値","数値","文字列","日付"],
              "rows": [
                ["201","11","1","有効","2026-03-21"],
                ["202","11","2","有効","2026-04-02"],
                ["203","12","1","有効","2026-04-01"],
                ["205","14","3","有効","2026-04-30"],
                ["204","13","3","有効","2026-04-03"]
              ]
            }
          },
          {
            "label": "処理後の booking_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM booking_log",
            "result": {
              "names": ["log_id","booking_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["73","204","取消"],
                ["301","204","再予約"]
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
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","1"]
              ]
            }
          ],
          [
            {
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","1"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の sessions を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sessions",
            "result": {
              "names": ["session_id","room","held_on","capacity","format"],
              "types": ["数値","文字列","日付","数値","文字列"],
              "rows": [
                ["13","B","2026-04-30","2","集合"],
                ["11","A","2026-04-01","2","集合"],
                ["12","A","2026-04-01","3","オンライン"],
                ["14","B","2026-05-01","4","集合"],
                ["15","C","2026-07-01","3","集合"],
                ["16","A","2026-04-24","3","集合"],
                ["17","C","2026-04-21","1","集合"],
                ["18","C","2026-03-31","2","オンライン"],
                ["19","D","2026-04-26","8","オンライン"]
              ]
            }
          },
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on"],
              "types": ["数値","数値","数値","文字列","日付"],
              "rows": [
                ["207","11","4","有効","2026-04-01"],
                ["201","11","1","有効","2026-03-22"],
                ["203","12","1","有効","2026-04-11"],
                ["208","12","2","有効","2026-03-21"],
                ["211","16","3","有効","2026-04-01"],
                ["212","15","1","有効","2026-05-30"],
                ["213","18","3","有効","2026-02-01"],
                ["214","11","5","キャンセル","2026-04-01"],
                ["204","13","3","有効","2026-04-07"]
              ]
            }
          },
          {
            "label": "処理後の booking_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM booking_log",
            "result": {
              "names": ["log_id","booking_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["91","214","取消"],
                ["99","204","取消"],
                ["301","204","再予約"]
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
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","2"]
              ]
            }
          ],
          [
            {
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","2"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の sessions を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sessions",
            "result": {
              "names": ["session_id","room","held_on","capacity","format"],
              "types": ["数値","文字列","日付","数値","文字列"],
              "rows": [
                ["11","A","2026-04-03","3","集合"],
                ["12","A","2026-04-20","2","オンライン"],
                ["13","B","2026-04-21","2","集合"],
                ["14","B","2026-05-01","2","集合"]
              ]
            }
          },
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on"],
              "types": ["数値","数値","数値","文字列","日付"],
              "rows": []
            }
          },
          {
            "label": "処理後の booking_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM booking_log",
            "result": {
              "names": ["log_id","booking_id","action"],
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
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","1"]
              ]
            }
          ],
          [
            {
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","1"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の sessions を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sessions",
            "result": {
              "names": ["session_id","room","held_on","capacity","format"],
              "types": ["数値","文字列","日付","数値","文字列"],
              "rows": [
                ["11","A","2026-04-03","3","集合"],
                ["12","A","2026-04-20","2","オンライン"],
                ["13","B","2026-04-21","2","集合"],
                ["14","B","2026-05-01","2","集合"]
              ]
            }
          },
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on"],
              "types": ["数値","数値","数値","文字列","日付"],
              "rows": [
                ["201","11","1","有効","2026-03-21"],
                ["202","11","2","有効","2026-04-02"],
                ["203","12","1","有効","2026-04-01"],
                ["204","13","3","有効","2026-04-03"],
                ["205","14","3","有効","2026-04-30"]
              ]
            }
          },
          {
            "label": "処理後の booking_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM booking_log",
            "result": {
              "names": ["log_id","booking_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["73","204","取消"]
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
            "label": "処理後の sessions を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sessions",
            "result": {
              "names": ["session_id","room","held_on","capacity","format"],
              "types": ["数値","文字列","日付","数値","文字列"],
              "rows": [
                ["11","A","2026-04-03","3","集合"],
                ["12","A","2026-04-20","2","オンライン"],
                ["13","B","2026-04-21","2","集合"],
                ["14","B","2026-05-01","2","集合"]
              ]
            }
          },
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on"],
              "types": ["数値","数値","数値","文字列","日付"],
              "rows": [
                ["201","11","1","有効","2026-03-21"],
                ["202","11","2","有効","2026-04-02"],
                ["203","12","1","有効","2026-04-01"],
                ["204","13","3","キャンセル","2026-04-03"],
                ["205","14","3","有効","2026-04-30"]
              ]
            }
          },
          {
            "label": "処理後の booking_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM booking_log",
            "result": {
              "names": ["log_id","booking_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["73","204","取消"]
              ]
            }
          }
        ]
      }
    },
    {
      "key": "full",
      "title": "空席がない場合は予約も履歴も変えない",
      "checks": {
        "outputs": [
          [
            {
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","0"]
              ]
            }
          ],
          [
            {
              "names": ["session_id","seats"],
              "types": ["数値","数値"],
              "rows": [
                ["13","0"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の sessions を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM sessions",
            "result": {
              "names": ["session_id","room","held_on","capacity","format"],
              "types": ["数値","文字列","日付","数値","文字列"],
              "rows": [
                ["11","A","2026-04-03","3","集合"],
                ["12","A","2026-04-20","2","オンライン"],
                ["13","B","2026-04-21","1","集合"],
                ["14","B","2026-05-01","2","集合"]
              ]
            }
          },
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on"],
              "types": ["数値","数値","数値","文字列","日付"],
              "rows": [
                ["201","11","1","有効","2026-03-21"],
                ["202","11","2","有効","2026-04-02"],
                ["203","12","1","有効","2026-04-01"],
                ["204","13","3","キャンセル","2026-04-03"],
                ["205","14","3","有効","2026-04-30"],
                ["219","13","1","有効","2026-04-10"]
              ]
            }
          },
          {
            "label": "処理後の booking_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM booking_log",
            "result": {
              "names": ["log_id","booking_id","action"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["73","204","取消"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "twice": true,
    "transaction": "COMMIT",
    "readAfter": true
  }
});

import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["bookings"],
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
              "names": ["active"],
              "types": ["数値"],
              "rows": [
                ["4"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on","channel"],
              "types": ["数値","数値","数値","文字列","日付","文字列"],
              "rows": [
                ["201","11","1","有効","2026-03-21","未分類"],
                ["202","11","2","有効","2026-04-02","未分類"],
                ["203","12","1","有効","2026-04-01","未分類"],
                ["204","13","3","キャンセル","2026-04-03","未分類"],
                ["205","14","3","有効","2026-04-30","未分類"]
              ]
            }
          },
          {
            "label": "bookings の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'bookings'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["booking_id","integer","1","true"],
                ["session_id","integer","2","true"],
                ["student_id","integer","3","true"],
                ["state","text","4","true"],
                ["applied_on","date","5","true"],
                ["channel","text","6","true"]
              ]
            }
          },
          {
            "label": "bookings の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'bookings'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1}"]
              ]
            }
          },
          {
            "label": "列を省略した新しい登録の既定値を確認しましょう。",
            "sql": "INSERT INTO bookings (booking_id,session_id,student_id,state,applied_on) VALUES(991,13,5,'有効','2026-04-01') RETURNING channel",
            "result": {
              "names": ["channel"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO bookings VALUES (992,11,12,'有効','2026-04-01',NULL)",
            "rejects": "23502"
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO bookings VALUES (993,13,5,'有効','2026-04-01','窓口')",
            "rejects": "23505"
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
              "names": ["active"],
              "types": ["数値"],
              "rows": [
                ["7"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on","channel"],
              "types": ["数値","数値","数値","文字列","日付","文字列"],
              "rows": [
                ["207","11","4","有効","2026-04-01","未分類"],
                ["201","11","1","有効","2026-03-22","未分類"],
                ["203","12","1","有効","2026-04-11","未分類"],
                ["204","13","3","キャンセル","2026-04-07","未分類"],
                ["208","12","2","有効","2026-03-21","未分類"],
                ["211","16","3","有効","2026-04-01","未分類"],
                ["212","15","1","有効","2026-05-30","未分類"],
                ["213","18","3","有効","2026-02-01","未分類"],
                ["214","11","5","キャンセル","2026-04-01","未分類"]
              ]
            }
          },
          {
            "label": "bookings の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'bookings'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["booking_id","integer","1","true"],
                ["session_id","integer","2","true"],
                ["student_id","integer","3","true"],
                ["state","text","4","true"],
                ["applied_on","date","5","true"],
                ["channel","text","6","true"]
              ]
            }
          },
          {
            "label": "bookings の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'bookings'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1}"]
              ]
            }
          },
          {
            "label": "列を省略した新しい登録の既定値を確認しましょう。",
            "sql": "INSERT INTO bookings (booking_id,session_id,student_id,state,applied_on) VALUES(991,13,5,'有効','2026-04-01') RETURNING channel",
            "result": {
              "names": ["channel"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO bookings VALUES (992,11,12,'有効','2026-04-01',NULL)",
            "rejects": "23502"
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO bookings VALUES (993,13,5,'有効','2026-04-01','窓口')",
            "rejects": "23505"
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
              "names": ["active"],
              "types": ["数値"],
              "rows": [
                ["0"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の bookings を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM bookings",
            "result": {
              "names": ["booking_id","session_id","student_id","state","applied_on","channel"],
              "types": ["数値","数値","数値","文字列","日付","文字列"],
              "rows": []
            }
          },
          {
            "label": "bookings の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'bookings'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["booking_id","integer","1","true"],
                ["session_id","integer","2","true"],
                ["student_id","integer","3","true"],
                ["state","text","4","true"],
                ["applied_on","date","5","true"],
                ["channel","text","6","true"]
              ]
            }
          },
          {
            "label": "bookings の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'bookings'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1}"]
              ]
            }
          },
          {
            "label": "列を省略した新しい登録の既定値を確認しましょう。",
            "sql": "INSERT INTO bookings (booking_id,session_id,student_id,state,applied_on) VALUES(991,13,5,'有効','2026-04-01') RETURNING channel",
            "result": {
              "names": ["channel"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO bookings VALUES (992,11,12,'有効','2026-04-01',NULL)",
            "rejects": "23502"
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO bookings VALUES (993,13,5,'有効','2026-04-01','窓口')",
            "rejects": "23505"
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

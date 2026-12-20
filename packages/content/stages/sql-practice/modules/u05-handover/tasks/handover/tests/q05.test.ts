import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["bookings"],
  "ordered": false,
  "hint": "対象の期間、最後の状態、0件でも報告に残すものを確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          []
        ],
        "observations": [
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
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='reception'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM reception",
            "result": {
              "names": ["session_id","booking_id","student_id"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["11","201","1"],
                ["11","202","2"],
                ["12","203","1"],
                ["14","205","3"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO bookings VALUES(991,11,9,'有効','2026-04-01'); SELECT * FROM reception",
            "result": {
              "names": ["session_id","booking_id","student_id"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["11","201","1"],
                ["11","202","2"],
                ["12","203","1"],
                ["14","205","3"],
                ["11","991","9"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO bookings VALUES (992,11,9,'有効','2026-04-01')",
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
          []
        ],
        "observations": [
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
                ["204","13","3","キャンセル","2026-04-07"],
                ["208","12","2","有効","2026-03-21"],
                ["211","16","3","有効","2026-04-01"],
                ["212","15","1","有効","2026-05-30"],
                ["213","18","3","有効","2026-02-01"],
                ["214","11","5","キャンセル","2026-04-01"]
              ]
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='reception'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM reception",
            "result": {
              "names": ["session_id","booking_id","student_id"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["11","207","4"],
                ["11","201","1"],
                ["12","203","1"],
                ["12","208","2"],
                ["16","211","3"],
                ["15","212","1"],
                ["18","213","3"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO bookings VALUES(991,11,9,'有効','2026-04-01'); SELECT * FROM reception",
            "result": {
              "names": ["session_id","booking_id","student_id"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["11","207","4"],
                ["11","201","1"],
                ["12","203","1"],
                ["12","208","2"],
                ["16","211","3"],
                ["15","212","1"],
                ["18","213","3"],
                ["11","991","9"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO bookings VALUES (992,11,9,'有効','2026-04-01')",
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
          []
        ],
        "observations": [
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
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='reception'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM reception",
            "result": {
              "names": ["session_id","booking_id","student_id"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "INSERT INTO bookings VALUES(991,11,9,'有効','2026-04-01'); SELECT * FROM reception",
            "result": {
              "names": ["session_id","booking_id","student_id"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["11","991","9"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO bookings VALUES (992,11,9,'有効','2026-04-01')",
            "rejects": "23505"
          }
        ]
      }
    }
  ],
  "change": {}
});

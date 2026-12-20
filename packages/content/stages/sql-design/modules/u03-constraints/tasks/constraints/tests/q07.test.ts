import { checkSql } from "./check";

checkSql("q07", {
  "tables": ["catalog"],
  "ordered": false,
  "hint": "正しい行も入るか、未入力と0を両方試しましょう。",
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
            "label": "処理後の catalog を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM catalog",
            "result": {
              "names": ["item_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","カメラ"],
                ["2","三脚"]
              ]
            }
          },
          {
            "label": "rentals の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'rentals'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["item_id","integer","1","true"],
                ["rental_no","integer","2","true"],
                ["days","integer","3","true"]
              ]
            }
          },
          {
            "label": "rentals の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'rentals'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1,2}"]
              ]
            }
          },
          {
            "label": "作成直後の表は空です。",
            "sql": "SELECT * FROM rentals",
            "result": {
              "names": ["item_id","rental_no","days"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "rentals に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO rentals VALUES (1,1,1),(1,2,4),(2,1,3) RETURNING *",
            "result": {
              "names": ["item_id","rental_no","days"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","1","1"],
                ["1","2","4"],
                ["2","1","3"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO rentals VALUES (1,1,2)",
            "rejects": "23505"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO rentals VALUES (980,1,2)",
            "rejects": "23503"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO rentals VALUES (1,3,NULL)",
            "rejects": "23502"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO rentals VALUES (1,4,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO rentals VALUES (2,2,-5)",
            "rejects": "23514"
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
            "label": "処理後の catalog を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM catalog",
            "result": {
              "names": ["item_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["7","マイク"],
                ["2","三脚"],
                ["1","小型カメラ"]
              ]
            }
          },
          {
            "label": "rentals の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'rentals'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["item_id","integer","1","true"],
                ["rental_no","integer","2","true"],
                ["days","integer","3","true"]
              ]
            }
          },
          {
            "label": "rentals の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'rentals'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1,2}"]
              ]
            }
          },
          {
            "label": "作成直後の表は空です。",
            "sql": "SELECT * FROM rentals",
            "result": {
              "names": ["item_id","rental_no","days"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "rentals に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO rentals VALUES (1,1,1),(1,2,4),(2,1,3) RETURNING *",
            "result": {
              "names": ["item_id","rental_no","days"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","1","1"],
                ["1","2","4"],
                ["2","1","3"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO rentals VALUES (1,1,2)",
            "rejects": "23505"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO rentals VALUES (980,1,2)",
            "rejects": "23503"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO rentals VALUES (1,3,NULL)",
            "rejects": "23502"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO rentals VALUES (1,4,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO rentals VALUES (2,2,-5)",
            "rejects": "23514"
          }
        ]
      }
    }
  ],
  "change": {}
});

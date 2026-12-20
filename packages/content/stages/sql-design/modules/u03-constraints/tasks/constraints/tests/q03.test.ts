import { checkSql } from "./check";

checkSql("q03", {
  "tables": [],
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
            "label": "seats の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'seats'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["room_id","integer","2","true"],
                ["seat_no","integer","3","true"]
              ]
            }
          },
          {
            "label": "seats の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'seats'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1}"]
              ]
            }
          },
          {
            "label": "作成直後の表は空です。",
            "sql": "SELECT * FROM seats",
            "result": {
              "names": ["id","room_id","seat_no"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "seats に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO seats VALUES (1,7,2),(2,8,2),(3,7,3) RETURNING *",
            "result": {
              "names": ["id","room_id","seat_no"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["1","7","2"],
                ["2","8","2"],
                ["3","7","3"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO seats VALUES (4,7,2)",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO seats VALUES (5,4,NULL)",
            "rejects": "23502"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO seats VALUES (6,NULL,4)",
            "rejects": "23502"
          }
        ]
      }
    },
    {
      "key": "other",
      "title": "別の部屋では同じ席番号を使え、同じ部屋では二重登録を拒む",
      "checks": {
        "outputs": [
          []
        ],
        "observations": [
          {
            "label": "seats の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'seats'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["room_id","integer","2","true"],
                ["seat_no","integer","3","true"]
              ]
            }
          },
          {
            "label": "seats の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'seats'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1}"]
              ]
            }
          },
          {
            "label": "作成直後の表は空です。",
            "sql": "SELECT * FROM seats",
            "result": {
              "names": ["id","room_id","seat_no"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "seats に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO seats VALUES (11,101,8),(12,102,8),(13,101,9),(14,102,9) RETURNING *",
            "result": {
              "names": ["id","room_id","seat_no"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["11","101","8"],
                ["12","102","8"],
                ["13","101","9"],
                ["14","102","9"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO seats VALUES (15,102,9)",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO seats VALUES (16,102,NULL)",
            "rejects": "23502"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO seats VALUES (17,NULL,8)",
            "rejects": "23502"
          }
        ]
      }
    }
  ],
  "change": {}
});

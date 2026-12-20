import { checkSql } from "./check";

checkSql("q04", {
  "tables": [],
  "ordered": false,
  "hint": "列名、型、主キーを指定する列の組を確認しましょう。",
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
            "label": "holidays の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'holidays'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["closed_on","date","2","false"],
                ["label","text","3","false"]
              ]
            }
          },
          {
            "label": "holidays の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'holidays'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM holidays",
            "result": {
              "names": ["id","closed_on","label"],
              "types": ["数値","日付","文字列"],
              "rows": []
            }
          },
          {
            "label": "holidays に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO holidays VALUES (1,'2026-04-01','初日'),(2,'2026-04-02','2日目') RETURNING *",
            "result": {
              "names": ["id","closed_on","label"],
              "types": ["数値","日付","文字列"],
              "rows": [
                ["1","2026-04-01","初日"],
                ["2","2026-04-02","2日目"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO holidays VALUES (2,'2026-05-01','開校')",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO holidays VALUES (NULL,'2026-06-01','最終日')",
            "rejects": "23502"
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
            "label": "holidays の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'holidays'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["closed_on","date","2","false"],
                ["label","text","3","false"]
              ]
            }
          },
          {
            "label": "holidays の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'holidays'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM holidays",
            "result": {
              "names": ["id","closed_on","label"],
              "types": ["数値","日付","文字列"],
              "rows": []
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO holidays VALUES (NULL,'2026-06-01','最終日')",
            "rejects": "23502"
          },
          {
            "label": "holidays に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO holidays VALUES (1,'2026-04-01','初日'),(2,'2026-04-02','2日目') RETURNING *",
            "result": {
              "names": ["id","closed_on","label"],
              "types": ["数値","日付","文字列"],
              "rows": [
                ["1","2026-04-01","初日"],
                ["2","2026-04-02","2日目"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO holidays VALUES (2,'2026-05-01','開校')",
            "rejects": "23505"
          }
        ]
      }
    }
  ],
  "change": {}
});

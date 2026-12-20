import { checkSql } from "./check";

checkSql("q06", {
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
            "label": "receipts の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'receipts'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["receipt_id","integer","1","true"],
                ["store_id","integer","2","false"],
                ["amount","integer","3","false"]
              ]
            }
          },
          {
            "label": "receipts の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'receipts'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM receipts",
            "result": {
              "names": ["receipt_id","store_id","amount"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "receipts に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO receipts VALUES (13,12,2000),(12,13,2000) RETURNING *",
            "result": {
              "names": ["receipt_id","store_id","amount"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["13","12","2000"],
                ["12","13","2000"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO receipts VALUES (13,10,100)",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO receipts VALUES (NULL,4,500)",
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
            "label": "receipts の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'receipts'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["receipt_id","integer","1","true"],
                ["store_id","integer","2","false"],
                ["amount","integer","3","false"]
              ]
            }
          },
          {
            "label": "receipts の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'receipts'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM receipts",
            "result": {
              "names": ["receipt_id","store_id","amount"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO receipts VALUES (NULL,4,500)",
            "rejects": "23502"
          },
          {
            "label": "receipts に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO receipts VALUES (13,12,2000),(12,13,2000) RETURNING *",
            "result": {
              "names": ["receipt_id","store_id","amount"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["13","12","2000"],
                ["12","13","2000"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO receipts VALUES (13,10,100)",
            "rejects": "23505"
          }
        ]
      }
    }
  ],
  "change": {}
});

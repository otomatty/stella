import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["customers"],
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
            "label": "処理後の customers を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM customers",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","青木"],
                ["2","井上"],
                ["3","上田"],
                ["4","大野"]
              ]
            }
          },
          {
            "label": "allocations の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'allocations'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["customer_id","integer","2","true"],
                ["code","text","3","true"]
              ]
            }
          },
          {
            "label": "allocations の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'allocations'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM allocations",
            "result": {
              "names": ["id","customer_id","code"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "allocations に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO allocations VALUES (1,1,'A'),(2,2,'A'),(3,1,'B') RETURNING *",
            "result": {
              "names": ["id","customer_id","code"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","A"],
                ["2","2","A"],
                ["3","1","B"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO allocations VALUES (4,2,'A')",
            "rejects": "23505"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO allocations VALUES (5,888,'Q')",
            "rejects": "23503"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO allocations VALUES (6,1,NULL)",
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
            "label": "処理後の customers を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM customers",
            "result": {
              "names": ["customer_id","name"],
              "types": ["数値","文字列"],
              "rows": [
                ["9","森"],
                ["2","井上"],
                ["5","青木"],
                ["1","青木"],
                ["6","高井"],
                ["3","新田"],
                ["4","木谷"]
              ]
            }
          },
          {
            "label": "allocations の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'allocations'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["customer_id","integer","2","true"],
                ["code","text","3","true"]
              ]
            }
          },
          {
            "label": "allocations の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'allocations'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM allocations",
            "result": {
              "names": ["id","customer_id","code"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "allocations に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO allocations VALUES (1,1,'A'),(2,2,'A'),(3,1,'B') RETURNING *",
            "result": {
              "names": ["id","customer_id","code"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","A"],
                ["2","2","A"],
                ["3","1","B"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO allocations VALUES (4,2,'A')",
            "rejects": "23505"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO allocations VALUES (5,888,'Q')",
            "rejects": "23503"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO allocations VALUES (6,1,NULL)",
            "rejects": "23502"
          }
        ]
      }
    }
  ],
  "change": {}
});

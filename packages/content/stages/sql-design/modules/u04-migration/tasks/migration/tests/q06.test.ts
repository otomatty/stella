import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["corrected"],
  "ordered": false,
  "hint": "移行前からある行と、新規の省略時の値を別々に確認しましょう。",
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
            "label": "処理後の orders を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM orders",
            "result": {
              "names": ["order_id","customer_id","amount","status","ordered_on","paid_at","shipping","coupon","source"],
              "types": ["数値","数値","数値","文字列","日付","時点","数値","文字列","文字列"],
              "rows": [
                ["101","1","3000","支払済み","2026-03-31","2026-04-01 00:00:00+09","500","X1","不明"],
                ["102","1","3000","キャンセル","2026-04-30","2026-04-30 23:59:59.5+09","0",null,"不明"],
                ["103","2","4500","支払済み","2026-04-10","2026-04-15 12:00:00+09","300","X1","不明"],
                ["104","3","8000","キャンセル","2026-04-17","2026-04-18 12:00:00+09","300",null,"不明"],
                ["105","2","2800","支払済み","2026-04-23","2026-04-25 11:00:00+09","200",null,"不明"],
                ["106","1","4000","支払済み","2026-04-30","2026-05-01 00:00:00+09","500","X2","不明"],
                ["107","2","6000","支払済み","2026-03-31","2026-03-31 23:59:59+09","0",null,"不明"],
                ["108","3","7000","未払い","2026-04-20",null,"300",null,"不明"],
                ["109","2","5000","支払済み","2026-06-30","2026-07-01 00:00:00+09","0",null,"不明"]
              ]
            }
          },
          {
            "label": "orders の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'orders'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["customer_id","integer","2","true"],
                ["amount","integer","3","true"],
                ["status","text","4","true"],
                ["ordered_on","date","5","true"],
                ["paid_at","timestamp with time zone","6","false"],
                ["shipping","integer","7","true"],
                ["coupon","text","8","false"],
                ["source","text","9","true"]
              ]
            }
          },
          {
            "label": "orders の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'orders'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO orders (order_id,customer_id,amount,status,ordered_on,shipping) VALUES(991,1,500,'未払い','2026-03-31',0) RETURNING source",
            "result": {
              "names": ["source"],
              "types": ["文字列"],
              "rows": [
                ["不明"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO orders VALUES (992,1,500,'未払い','2026-04-01',NULL,0,NULL,NULL)",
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
            "label": "処理後の orders を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM orders",
            "result": {
              "names": ["order_id","customer_id","amount","status","ordered_on","paid_at","shipping","coupon","source"],
              "types": ["数値","数値","数値","文字列","日付","時点","数値","文字列","文字列"],
              "rows": [
                ["102","1","2999","キャンセル","2026-04-10","2026-04-30 23:59:59.7+09","100","Q2","不明"],
                ["101","1","3000","支払済み","2026-03-31","2026-04-01 00:00:00+09","0",null,"不明"],
                ["103","2","4500","支払済み","2026-04-01","2026-04-01 00:00:00+09","500",null,"不明"],
                ["106","1","4000","支払済み","2026-04-29","2026-04-30 23:59:59+09","0","Q3","不明"],
                ["217","5","2000","支払済み","2026-04-03","2026-04-04 11:00:00+09","200",null,"不明"],
                ["216","5","2000","支払済み","2026-04-02","2026-04-02 12:00:00+09","100","Q3","不明"],
                ["215","5","2000","支払済み","2026-04-01","2026-04-01 00:00:00+09","100","Q1","不明"],
                ["210","3","9000","キャンセル","2026-04-30","2026-04-30 12:00:00+09","0","Q3","不明"],
                ["220","2","4600","支払済み","2026-04-01","2026-05-01 00:00:00+09","500",null,"不明"],
                ["211","9","4000","支払済み","2026-04-14","2026-04-14 08:00:00+09","100","Q5","不明"],
                ["206","9","4000","支払済み","2026-04-04","2026-04-04 08:00:00+09","100","Q5","不明"],
                ["204","6","5500","未払い","2026-04-01",null,"0",null,"不明"],
                ["237","2","7100","支払済み","2026-06-10","2026-06-30 12:00:00+09","0","Q4","不明"],
                ["234","2","3100","支払済み","2026-07-30","2026-08-01 00:00:00+09","0",null,"不明"]
              ]
            }
          },
          {
            "label": "orders の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'orders'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["customer_id","integer","2","true"],
                ["amount","integer","3","true"],
                ["status","text","4","true"],
                ["ordered_on","date","5","true"],
                ["paid_at","timestamp with time zone","6","false"],
                ["shipping","integer","7","true"],
                ["coupon","text","8","false"],
                ["source","text","9","true"]
              ]
            }
          },
          {
            "label": "orders の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'orders'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO orders (order_id,customer_id,amount,status,ordered_on,shipping) VALUES(991,1,500,'未払い','2026-03-31',0) RETURNING source",
            "result": {
              "names": ["source"],
              "types": ["文字列"],
              "rows": [
                ["不明"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO orders VALUES (992,1,500,'未払い','2026-04-01',NULL,0,NULL,NULL)",
            "rejects": "23502"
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
            "label": "処理後の orders を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM orders",
            "result": {
              "names": ["order_id","customer_id","amount","status","ordered_on","paid_at","shipping","coupon","source"],
              "types": ["数値","数値","数値","文字列","日付","時点","数値","文字列","文字列"],
              "rows": []
            }
          },
          {
            "label": "orders の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'orders'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["customer_id","integer","2","true"],
                ["amount","integer","3","true"],
                ["status","text","4","true"],
                ["ordered_on","date","5","true"],
                ["paid_at","timestamp with time zone","6","false"],
                ["shipping","integer","7","true"],
                ["coupon","text","8","false"],
                ["source","text","9","true"]
              ]
            }
          },
          {
            "label": "orders の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'orders'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO orders (order_id,customer_id,amount,status,ordered_on,shipping) VALUES(991,1,500,'未払い','2026-03-31',0) RETURNING source",
            "result": {
              "names": ["source"],
              "types": ["文字列"],
              "rows": [
                ["不明"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO orders VALUES (992,1,500,'未払い','2026-04-01',NULL,0,NULL,NULL)",
            "rejects": "23502"
          }
        ]
      }
    }
  ],
  "change": {
    "transaction": "COMMIT"
  }
});

import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["corrected"],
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
            "label": "処理後の orders を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM orders",
            "result": {
              "names": ["order_id","customer_id","amount","status","ordered_on","paid_at","shipping","coupon"],
              "types": ["数値","数値","数値","文字列","日付","時点","数値","文字列"],
              "rows": [
                ["101","1","3000","支払済み","2026-03-31","2026-04-01 00:00:00+09","500","X1"],
                ["102","1","3000","キャンセル","2026-04-30","2026-04-30 23:59:59.5+09","0",null],
                ["103","2","4500","支払済み","2026-04-10","2026-04-15 12:00:00+09","300","X1"],
                ["104","3","8000","キャンセル","2026-04-17","2026-04-18 12:00:00+09","300",null],
                ["105","2","2800","支払済み","2026-04-23","2026-04-25 11:00:00+09","200",null],
                ["106","1","4000","支払済み","2026-04-30","2026-05-01 00:00:00+09","500","X2"],
                ["107","2","6000","支払済み","2026-03-31","2026-03-31 23:59:59+09","0",null],
                ["108","3","7000","未払い","2026-04-20",null,"300",null],
                ["109","2","5000","支払済み","2026-06-30","2026-07-01 00:00:00+09","0",null]
              ]
            }
          },
          {
            "label": "details の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'details'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["qty","integer","3","true"]
              ]
            }
          },
          {
            "label": "details の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'details'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM details",
            "result": {
              "names": ["order_id","line_no","qty"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "details に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO details VALUES (101,1,1),(101,2,2),(103,1,3) RETURNING *",
            "result": {
              "names": ["order_id","line_no","qty"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["101","1","1"],
                ["101","2","2"],
                ["103","1","3"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO details VALUES (101,2,7)",
            "rejects": "23505"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO details VALUES (999,1,1)",
            "rejects": "23503"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO details VALUES (103,2,NULL)",
            "rejects": "23502"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO details VALUES (101,3,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO details VALUES (103,2,-1)",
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
            "label": "処理後の orders を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM orders",
            "result": {
              "names": ["order_id","customer_id","amount","status","ordered_on","paid_at","shipping","coupon"],
              "types": ["数値","数値","数値","文字列","日付","時点","数値","文字列"],
              "rows": [
                ["102","1","2999","キャンセル","2026-04-10","2026-04-30 23:59:59.7+09","100","Q2"],
                ["101","1","3000","支払済み","2026-03-31","2026-04-01 00:00:00+09","0",null],
                ["103","2","4500","支払済み","2026-04-01","2026-04-01 00:00:00+09","500",null],
                ["106","1","4000","支払済み","2026-04-29","2026-04-30 23:59:59+09","0","Q3"],
                ["217","5","2000","支払済み","2026-04-03","2026-04-04 11:00:00+09","200",null],
                ["216","5","2000","支払済み","2026-04-02","2026-04-02 12:00:00+09","100","Q3"],
                ["215","5","2000","支払済み","2026-04-01","2026-04-01 00:00:00+09","100","Q1"],
                ["210","3","9000","キャンセル","2026-04-30","2026-04-30 12:00:00+09","0","Q3"],
                ["220","2","4600","支払済み","2026-04-01","2026-05-01 00:00:00+09","500",null],
                ["211","9","4000","支払済み","2026-04-14","2026-04-14 08:00:00+09","100","Q5"],
                ["206","9","4000","支払済み","2026-04-04","2026-04-04 08:00:00+09","100","Q5"],
                ["204","6","5500","未払い","2026-04-01",null,"0",null],
                ["237","2","7100","支払済み","2026-06-10","2026-06-30 12:00:00+09","0","Q4"],
                ["234","2","3100","支払済み","2026-07-30","2026-08-01 00:00:00+09","0",null]
              ]
            }
          },
          {
            "label": "details の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'details'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["qty","integer","3","true"]
              ]
            }
          },
          {
            "label": "details の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'details'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM details",
            "result": {
              "names": ["order_id","line_no","qty"],
              "types": ["数値","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "details に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO details VALUES (101,1,1),(101,2,2),(103,1,3) RETURNING *",
            "result": {
              "names": ["order_id","line_no","qty"],
              "types": ["数値","数値","数値"],
              "rows": [
                ["101","1","1"],
                ["101","2","2"],
                ["103","1","3"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO details VALUES (101,2,7)",
            "rejects": "23505"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO details VALUES (999,1,1)",
            "rejects": "23503"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO details VALUES (103,2,NULL)",
            "rejects": "23502"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO details VALUES (101,3,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO details VALUES (103,2,-1)",
            "rejects": "23514"
          }
        ]
      }
    }
  ],
  "change": {}
});

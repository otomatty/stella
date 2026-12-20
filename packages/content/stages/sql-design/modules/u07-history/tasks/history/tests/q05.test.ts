import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["corrected","products","order_archive"],
  "ordered": false,
  "hint": "現在価格を使う列と、購入時の単価を守る列を確かめましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["total"],
              "types": ["数値"],
              "rows": [
                ["7500"]
              ]
            }
          ]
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
            "label": "処理後の products を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM products",
            "result": {
              "names": ["code","name","price"],
              "types": ["文字列","文字列","数値"],
              "rows": [
                ["B","ボトル","1000"],
                ["C","バッグ","3200"],
                ["D","かご","800"],
                ["A","ポーチ","1800"]
              ]
            }
          },
          {
            "label": "処理後の order_archive を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM order_archive",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["101","1","A","1000","2"],
                ["101","2","B","1000","1"],
                ["102","1","C","3000","1"],
                ["103","1","A","1500","3"],
                ["104","1","D","800","10"],
                ["105","1","B","1400","2"],
                ["106","1","B","1000","4"],
                ["107","1","C","3000","2"],
                ["108","1","C","3500","2"],
                ["109","1","D","1000","5"]
              ]
            }
          },
          {
            "label": "order_lines の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'order_lines'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["code","text","3","true"],
                ["unit_price","integer","4","true"],
                ["qty","integer","5","true"]
              ]
            }
          },
          {
            "label": "order_lines の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'order_lines'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1,2}"]
              ]
            }
          },
          {
            "label": "旧明細の番号、単価、数量が残っているか照合しましょう。",
            "sql": "SELECT * FROM order_lines",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["101","1","A","1000","2"],
                ["101","2","B","1000","1"],
                ["102","1","C","3000","1"],
                ["103","1","A","1500","3"],
                ["104","1","D","800","10"],
                ["105","1","B","1400","2"],
                ["106","1","B","1000","4"],
                ["107","1","C","3000","2"],
                ["108","1","C","3500","2"],
                ["109","1","D","1000","5"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO order_lines VALUES (101,1,'A',140,1)",
            "rejects": "23505"
          },
          {
            "label": "order_lines に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO order_lines VALUES (101,81,'A',0,2),(103,81,'A',900,1) RETURNING *",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["101","81","A","0","2"],
                ["103","81","A","900","1"]
              ]
            }
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO order_lines VALUES (990,5,'A',900,1)",
            "rejects": "23503"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO order_lines VALUES (101,44,'X',500,1)",
            "rejects": "23503"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,5,'B',500,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,6,'C',-10,1)",
            "rejects": "23514"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,7,'A',100,NULL)",
            "rejects": "23502"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,8,'A',NULL,1)",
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
          [
            {
              "names": ["total"],
              "types": ["数値"],
              "rows": [
                ["19500"]
              ]
            }
          ]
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
            "label": "処理後の products を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM products",
            "result": {
              "names": ["code","name","price"],
              "types": ["文字列","文字列","数値"],
              "rows": [
                ["C","かばん","5000"],
                ["D","箱","800"],
                ["B","びん","900"],
                ["E","手帳","500"],
                ["A","財布","1800"]
              ]
            }
          },
          {
            "label": "処理後の order_archive を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM order_archive",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["102","1","C","2999","1"],
                ["101","1","A","1000","1"],
                ["101","2","B","1000","1"],
                ["101","3","A","1000","1"],
                ["103","1","A","1500","3"],
                ["106","1","C","4000","1"],
                ["217","1","B","1000","2"],
                ["216","1","B","1000","2"],
                ["215","1","B","1000","2"],
                ["210","1","C","3000","3"],
                ["220","1","C","2300","2"],
                ["211","1","D","1000","1"],
                ["211","2","B","1000","3"],
                ["206","1","B","1000","4"],
                ["204","1","A","5500","1"],
                ["237","1","C","7100","1"],
                ["234","1","D","3100","1"]
              ]
            }
          },
          {
            "label": "order_lines の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'order_lines'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["code","text","3","true"],
                ["unit_price","integer","4","true"],
                ["qty","integer","5","true"]
              ]
            }
          },
          {
            "label": "order_lines の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'order_lines'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1,2}"]
              ]
            }
          },
          {
            "label": "旧明細の番号、単価、数量が残っているか照合しましょう。",
            "sql": "SELECT * FROM order_lines",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["102","1","C","2999","1"],
                ["101","1","A","1000","1"],
                ["101","2","B","1000","1"],
                ["101","3","A","1000","1"],
                ["103","1","A","1500","3"],
                ["106","1","C","4000","1"],
                ["217","1","B","1000","2"],
                ["216","1","B","1000","2"],
                ["215","1","B","1000","2"],
                ["210","1","C","3000","3"],
                ["220","1","C","2300","2"],
                ["211","1","D","1000","1"],
                ["211","2","B","1000","3"],
                ["206","1","B","1000","4"],
                ["204","1","A","5500","1"],
                ["237","1","C","7100","1"],
                ["234","1","D","3100","1"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO order_lines VALUES (101,1,'A',140,1)",
            "rejects": "23505"
          },
          {
            "label": "order_lines に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO order_lines VALUES (101,81,'A',0,2),(103,81,'A',900,1) RETURNING *",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["101","81","A","0","2"],
                ["103","81","A","900","1"]
              ]
            }
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO order_lines VALUES (990,5,'A',900,1)",
            "rejects": "23503"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO order_lines VALUES (101,44,'X',500,1)",
            "rejects": "23503"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,5,'B',500,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,6,'C',-10,1)",
            "rejects": "23514"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,7,'A',100,NULL)",
            "rejects": "23502"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,8,'A',NULL,1)",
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
          [
            {
              "names": ["total"],
              "types": ["数値"],
              "rows": [
                ["0"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の orders を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM orders",
            "result": {
              "names": ["order_id","customer_id","amount","status","ordered_on","paid_at","shipping","coupon"],
              "types": ["数値","数値","数値","文字列","日付","時点","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "処理後の products を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM products",
            "result": {
              "names": ["code","name","price"],
              "types": ["文字列","文字列","数値"],
              "rows": []
            }
          },
          {
            "label": "処理後の order_archive を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM order_archive",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "order_lines の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'order_lines'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["code","text","3","true"],
                ["unit_price","integer","4","true"],
                ["qty","integer","5","true"]
              ]
            }
          },
          {
            "label": "order_lines の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'order_lines'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1,2}"]
              ]
            }
          },
          {
            "label": "旧明細の番号、単価、数量が残っているか照合しましょう。",
            "sql": "SELECT * FROM order_lines",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": []
            }
          }
        ]
      }
    },
    {
      "key": "split",
      "title": "購入点数を保って明細を分けても集計単位が正しい",
      "checks": {
        "outputs": [
          [
            {
              "names": ["total"],
              "types": ["数値"],
              "rows": [
                ["7500"]
              ]
            }
          ]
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
            "label": "処理後の products を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM products",
            "result": {
              "names": ["code","name","price"],
              "types": ["文字列","文字列","数値"],
              "rows": [
                ["B","ボトル","1000"],
                ["C","バッグ","3200"],
                ["D","かご","800"],
                ["A","ポーチ","1800"]
              ]
            }
          },
          {
            "label": "処理後の order_archive を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM order_archive",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["101","1","A","1000","1"],
                ["101","3","A","1000","1"],
                ["101","2","B","1000","1"],
                ["102","1","C","3000","1"],
                ["103","1","A","1500","3"],
                ["104","1","D","800","10"],
                ["105","1","B","1400","2"],
                ["106","1","B","1000","4"],
                ["107","1","C","3000","2"],
                ["108","1","C","3500","2"],
                ["109","1","D","1000","5"]
              ]
            }
          },
          {
            "label": "order_lines の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'order_lines'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["code","text","3","true"],
                ["unit_price","integer","4","true"],
                ["qty","integer","5","true"]
              ]
            }
          },
          {
            "label": "order_lines の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'order_lines'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1,2}"]
              ]
            }
          },
          {
            "label": "旧明細の番号、単価、数量が残っているか照合しましょう。",
            "sql": "SELECT * FROM order_lines",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["101","1","A","1000","1"],
                ["101","3","A","1000","1"],
                ["101","2","B","1000","1"],
                ["102","1","C","3000","1"],
                ["103","1","A","1500","3"],
                ["104","1","D","800","10"],
                ["105","1","B","1400","2"],
                ["106","1","B","1000","4"],
                ["107","1","C","3000","2"],
                ["108","1","C","3500","2"],
                ["109","1","D","1000","5"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO order_lines VALUES (101,1,'A',140,1)",
            "rejects": "23505"
          },
          {
            "label": "order_lines に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO order_lines VALUES (101,81,'A',0,2),(103,81,'A',900,1) RETURNING *",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": [
                ["101","81","A","0","2"],
                ["103","81","A","900","1"]
              ]
            }
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO order_lines VALUES (990,5,'A',900,1)",
            "rejects": "23503"
          },
          {
            "label": "実在しない番号の参照を防ぎます。",
            "sql": "INSERT INTO order_lines VALUES (101,44,'X',500,1)",
            "rejects": "23503"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,5,'B',500,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,6,'C',-10,1)",
            "rejects": "23514"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,7,'A',100,NULL)",
            "rejects": "23502"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO order_lines VALUES (101,8,'A',NULL,1)",
            "rejects": "23502"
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

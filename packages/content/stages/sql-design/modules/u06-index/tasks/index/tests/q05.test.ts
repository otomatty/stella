import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["corrected"],
  "ordered": true,
  "hint": "検索の対象、索引の列の並びと方向を確認しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "checks": {
        "outputs": [
          [
            {
              "names": ["order_id","paid_at"],
              "types": ["数値","時点"],
              "rows": [
                ["101","2026-04-01 00:00:00+09"],
                ["103","2026-04-15 12:00:00+09"],
                ["105","2026-04-25 11:00:00+09"]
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
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'orders'::regclass AND x.relname = 'orders_status_paid'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","4 6","0 0","2","true","true"]
              ]
            }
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
              "names": ["order_id","paid_at"],
              "types": ["数値","時点"],
              "rows": [
                ["101","2026-04-01 00:00:00+09"],
                ["103","2026-04-01 00:00:00+09"],
                ["215","2026-04-01 00:00:00+09"],
                ["216","2026-04-02 12:00:00+09"],
                ["206","2026-04-04 08:00:00+09"],
                ["217","2026-04-04 11:00:00+09"],
                ["211","2026-04-14 08:00:00+09"],
                ["106","2026-04-30 23:59:59+09"]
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
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'orders'::regclass AND x.relname = 'orders_status_paid'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","4 6","0 0","2","true","true"]
              ]
            }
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
              "names": ["order_id","paid_at"],
              "types": ["数値","時点"],
              "rows": []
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
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'orders'::regclass AND x.relname = 'orders_status_paid'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","4 6","0 0","2","true","true"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "plan": true
  }
});

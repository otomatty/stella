import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["lines"],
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
              "names": ["order_id","line_no"],
              "types": ["数値","数値"],
              "rows": [
                ["101","1"],
                ["103","1"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の lines を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM lines",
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
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'lines'::regclass AND x.relname = 'lines_code_order'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","3 1","0 0","2","true","true"]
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
              "names": ["order_id","line_no"],
              "types": ["数値","数値"],
              "rows": [
                ["101","1"],
                ["101","3"],
                ["103","1"],
                ["204","1"]
              ]
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の lines を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM lines",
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
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'lines'::regclass AND x.relname = 'lines_code_order'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","3 1","0 0","2","true","true"]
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
              "names": ["order_id","line_no"],
              "types": ["数値","数値"],
              "rows": []
            }
          ]
        ],
        "observations": [
          {
            "label": "処理後の lines を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM lines",
            "result": {
              "names": ["order_id","line_no","code","unit_price","qty"],
              "types": ["数値","数値","文字列","数値","数値"],
              "rows": []
            }
          },
          {
            "label": "指定した索引の名前、列の順番、向きと種類を確認しましょう。",
            "sql": "SELECT am.amname::text, i.indisunique, i.indkey::text, i.indoption::text, i.indnkeyatts, i.indisvalid, i.indpred IS NULL AS all_rows FROM pg_index i JOIN pg_class x ON x.oid = i.indexrelid JOIN pg_am am ON am.oid=x.relam WHERE i.indrelid = 'lines'::regclass AND x.relname = 'lines_code_order'",
            "result": {
              "names": ["amname","indisunique","indkey","indoption","indnkeyatts","indisvalid","all_rows"],
              "types": ["文字列","真偽値","文字列","文字列","数値","真偽値","真偽値"],
              "rows": [
                ["btree","false","3 1","0 0","2","true","true"]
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

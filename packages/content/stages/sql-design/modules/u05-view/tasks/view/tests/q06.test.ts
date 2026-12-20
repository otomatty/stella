import { checkSql } from "./check";

checkSql("q06", {
  "tables": ["lines","products"],
  "ordered": false,
  "hint": "必要な列と、元の表が変わった後の出力を見直しましょう。",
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
            "label": "処理後の products を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM products",
            "result": {
              "names": ["code","name","price"],
              "types": ["文字列","文字列","数値"],
              "rows": [
                ["A","ポーチ","1500"],
                ["B","ボトル","1000"],
                ["C","バッグ","3200"],
                ["D","かご","800"]
              ]
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='historical'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM historical",
            "result": {
              "names": ["order_id","total"],
              "types": ["数値","数値"],
              "rows": [
                ["101","3000"],
                ["108","7000"],
                ["103","4500"],
                ["104","8000"],
                ["105","2800"],
                ["107","6000"],
                ["102","3000"],
                ["109","5000"],
                ["106","4000"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "UPDATE products SET price=2450 WHERE code='A'; INSERT INTO lines VALUES(101,99,'A',1350,2); SELECT * FROM historical",
            "result": {
              "names": ["order_id","total"],
              "types": ["数値","数値"],
              "rows": [
                ["101","5700"],
                ["108","7000"],
                ["103","4500"],
                ["104","8000"],
                ["105","2800"],
                ["107","6000"],
                ["102","3000"],
                ["109","5000"],
                ["106","4000"]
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
          []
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
            "label": "処理後の products を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM products",
            "result": {
              "names": ["code","name","price"],
              "types": ["文字列","文字列","数値"],
              "rows": [
                ["C","かばん","5000"],
                ["D","箱","800"],
                ["B","びん","900"],
                ["A","財布","1500"],
                ["E","手帳","500"]
              ]
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='historical'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM historical",
            "result": {
              "names": ["order_id","total"],
              "types": ["数値","数値"],
              "rows": [
                ["237","7100"],
                ["101","3000"],
                ["103","4500"],
                ["210","9000"],
                ["204","5500"],
                ["216","2000"],
                ["220","4600"],
                ["102","2999"],
                ["206","4000"],
                ["217","2000"],
                ["234","3100"],
                ["211","4000"],
                ["106","4000"],
                ["215","2000"]
              ]
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "UPDATE products SET price=2450 WHERE code='A'; INSERT INTO lines VALUES(101,99,'A',1350,2); SELECT * FROM historical",
            "result": {
              "names": ["order_id","total"],
              "types": ["数値","数値"],
              "rows": [
                ["237","7100"],
                ["101","5700"],
                ["103","4500"],
                ["210","9000"],
                ["204","5500"],
                ["216","2000"],
                ["220","4600"],
                ["102","2999"],
                ["206","4000"],
                ["217","2000"],
                ["234","3100"],
                ["211","4000"],
                ["106","4000"],
                ["215","2000"]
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
          []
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
            "label": "処理後の products を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM products",
            "result": {
              "names": ["code","name","price"],
              "types": ["文字列","文字列","数値"],
              "rows": []
            }
          },
          {
            "label": "指定された名前で通常のビューを作成します。",
            "sql": "SELECT relkind::text FROM pg_class WHERE oid='historical'::regclass",
            "result": {
              "names": ["relkind"],
              "types": ["文字列"],
              "rows": [
                ["v"]
              ]
            }
          },
          {
            "label": "ビューの列、行の範囲、値を確認しましょう。",
            "sql": "SELECT * FROM historical",
            "result": {
              "names": ["order_id","total"],
              "types": ["数値","数値"],
              "rows": []
            }
          },
          {
            "label": "元の表の変更後もビューの出力を確かめます。",
            "sql": "UPDATE products SET price=2450 WHERE code='A'; INSERT INTO lines VALUES(101,99,'A',1350,2); SELECT * FROM historical",
            "result": {
              "names": ["order_id","total"],
              "types": ["数値","数値"],
              "rows": [
                ["101","2700"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {}
});

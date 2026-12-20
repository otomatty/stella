import { checkSql } from "./check";

checkSql("q04", {
  "tables": ["stockroom"],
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
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty","label"],
              "types": ["数値","文字列","数値","文字列"],
              "rows": [
                ["1","005","0","空"],
                ["2","011","5","在庫あり"]
              ]
            }
          },
          {
            "label": "stockroom の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'stockroom'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["slot_id","integer","1","true"],
                ["code","text","2","true"],
                ["qty","integer","3","true"],
                ["label","text","4","true"]
              ]
            }
          },
          {
            "label": "stockroom の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'stockroom'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO stockroom (slot_id,code,qty) VALUES(91,'890',1) RETURNING label",
            "result": {
              "names": ["label"],
              "types": ["文字列"],
              "rows": [
                ["確認前"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO stockroom VALUES (92,'007',1,NULL)",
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
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty","label"],
              "types": ["数値","文字列","数値","文字列"],
              "rows": [
                ["4","002","9","在庫あり"],
                ["2","004","1","在庫あり"],
                ["1","003","10","在庫あり"]
              ]
            }
          },
          {
            "label": "stockroom の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'stockroom'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["slot_id","integer","1","true"],
                ["code","text","2","true"],
                ["qty","integer","3","true"],
                ["label","text","4","true"]
              ]
            }
          },
          {
            "label": "stockroom の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'stockroom'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO stockroom (slot_id,code,qty) VALUES(91,'890',1) RETURNING label",
            "result": {
              "names": ["label"],
              "types": ["文字列"],
              "rows": [
                ["確認前"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO stockroom VALUES (92,'007',1,NULL)",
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
            "label": "処理後の stockroom を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM stockroom",
            "result": {
              "names": ["slot_id","code","qty","label"],
              "types": ["数値","文字列","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "stockroom の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'stockroom'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["slot_id","integer","1","true"],
                ["code","text","2","true"],
                ["qty","integer","3","true"],
                ["label","text","4","true"]
              ]
            }
          },
          {
            "label": "stockroom の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'stockroom'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO stockroom (slot_id,code,qty) VALUES(91,'890',1) RETURNING label",
            "result": {
              "names": ["label"],
              "types": ["文字列"],
              "rows": [
                ["確認前"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO stockroom VALUES (92,'007',1,NULL)",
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

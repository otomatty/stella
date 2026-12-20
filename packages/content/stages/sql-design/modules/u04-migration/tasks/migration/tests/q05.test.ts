import { checkSql } from "./check";

checkSql("q05", {
  "tables": ["drafts","migration_log"],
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
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state","channel"],
              "types": ["数値","文字列","文字列","文字列"],
              "rows": [
                ["8","008","確定","未分類"],
                ["7","007","仮","未分類"],
                ["9","014","仮","未分類"]
              ]
            }
          },
          {
            "label": "処理後の migration_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM migration_log",
            "result": {
              "names": ["log_id","action"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","登録"],
                ["9","区分追加"]
              ]
            }
          },
          {
            "label": "drafts の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'drafts'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["draft_id","integer","1","true"],
                ["code","text","2","true"],
                ["state","text","3","true"],
                ["channel","text","4","true"]
              ]
            }
          },
          {
            "label": "drafts の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'drafts'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO drafts (draft_id,code,state) VALUES(91,'084','仮') RETURNING channel",
            "result": {
              "names": ["channel"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO drafts VALUES (92,'084','仮',NULL)",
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
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state","channel"],
              "types": ["数値","文字列","文字列","文字列"],
              "rows": [
                ["11","011","仮","未分類"],
                ["7","072","保留","未分類"],
                ["8","008","仮","未分類"],
                ["39","007","確定","未分類"]
              ]
            }
          },
          {
            "label": "処理後の migration_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM migration_log",
            "result": {
              "names": ["log_id","action"],
              "types": ["数値","文字列"],
              "rows": [
                ["2","準備"],
                ["9","区分追加"]
              ]
            }
          },
          {
            "label": "drafts の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'drafts'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["draft_id","integer","1","true"],
                ["code","text","2","true"],
                ["state","text","3","true"],
                ["channel","text","4","true"]
              ]
            }
          },
          {
            "label": "drafts の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'drafts'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO drafts (draft_id,code,state) VALUES(91,'084','仮') RETURNING channel",
            "result": {
              "names": ["channel"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO drafts VALUES (92,'084','仮',NULL)",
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
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state","channel"],
              "types": ["数値","文字列","文字列","文字列"],
              "rows": []
            }
          },
          {
            "label": "処理後の migration_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM migration_log",
            "result": {
              "names": ["log_id","action"],
              "types": ["数値","文字列"],
              "rows": [
                ["9","区分追加"]
              ]
            }
          },
          {
            "label": "drafts の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'drafts'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["draft_id","integer","1","true"],
                ["code","text","2","true"],
                ["state","text","3","true"],
                ["channel","text","4","true"]
              ]
            }
          },
          {
            "label": "drafts の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'drafts'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO drafts (draft_id,code,state) VALUES(91,'084','仮') RETURNING channel",
            "result": {
              "names": ["channel"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO drafts VALUES (92,'084','仮',NULL)",
            "rejects": "23502"
          }
        ]
      }
    },
    {
      "key": "failure",
      "title": "途中の記録に失敗したら変更前の値を保つ",
      "checks": {
        "failure": "23514",
        "outputs": [
          []
        ],
        "observations": [
          {
            "label": "処理後の drafts を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM drafts",
            "result": {
              "names": ["draft_id","code","state"],
              "types": ["数値","文字列","文字列"],
              "rows": [
                ["8","008","確定"],
                ["7","007","仮"],
                ["9","014","仮"]
              ]
            }
          },
          {
            "label": "処理後の migration_log を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM migration_log",
            "result": {
              "names": ["log_id","action"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","登録"]
              ]
            }
          }
        ]
      }
    }
  ],
  "change": {
    "transaction": "COMMIT"
  }
});

import { checkSql } from "./check";

checkSql("q03", {
  "tables": ["jobs"],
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state","priority"],
              "types": ["数値","文字列","文字列","数値"],
              "rows": [
                ["1","001","完了","1"],
                ["2","032","待機","1"],
                ["3","044","作業中","1"]
              ]
            }
          },
          {
            "label": "jobs の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'jobs'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["job_id","integer","1","true"],
                ["asset","text","2","true"],
                ["state","text","3","true"],
                ["priority","integer","4","true"]
              ]
            }
          },
          {
            "label": "jobs の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'jobs'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO jobs (job_id,asset,state) VALUES(91,'128','待機') RETURNING priority",
            "result": {
              "names": ["priority"],
              "types": ["数値"],
              "rows": [
                ["1"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO jobs VALUES (92,'080','待機',NULL)",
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state","priority"],
              "types": ["数値","文字列","文字列","数値"],
              "rows": [
                ["2","017","保留","1"],
                ["13","011","待機","1"],
                ["7","032","待機","1"]
              ]
            }
          },
          {
            "label": "jobs の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'jobs'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["job_id","integer","1","true"],
                ["asset","text","2","true"],
                ["state","text","3","true"],
                ["priority","integer","4","true"]
              ]
            }
          },
          {
            "label": "jobs の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'jobs'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO jobs (job_id,asset,state) VALUES(91,'128','待機') RETURNING priority",
            "result": {
              "names": ["priority"],
              "types": ["数値"],
              "rows": [
                ["1"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO jobs VALUES (92,'080','待機',NULL)",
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
            "label": "処理後の jobs を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM jobs",
            "result": {
              "names": ["job_id","asset","state","priority"],
              "types": ["数値","文字列","文字列","数値"],
              "rows": []
            }
          },
          {
            "label": "jobs の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'jobs'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["job_id","integer","1","true"],
                ["asset","text","2","true"],
                ["state","text","3","true"],
                ["priority","integer","4","true"]
              ]
            }
          },
          {
            "label": "jobs の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'jobs'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO jobs (job_id,asset,state) VALUES(91,'128','待機') RETURNING priority",
            "result": {
              "names": ["priority"],
              "types": ["数値"],
              "rows": [
                ["1"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO jobs VALUES (92,'080','待機',NULL)",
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

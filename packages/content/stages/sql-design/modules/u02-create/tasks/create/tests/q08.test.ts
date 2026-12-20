import { checkSql } from "./check";

checkSql("q08", {
  "tables": [],
  "ordered": false,
  "hint": "列名、型、主キーを指定する列の組を確認しましょう。",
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
            "label": "lanes の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'lanes'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["race_id","integer","1","true"],
                ["lane_no","integer","2","true"],
                ["bib","text","3","false"]
              ]
            }
          },
          {
            "label": "lanes の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'lanes'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM lanes",
            "result": {
              "names": ["race_id","lane_no","bib"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "lanes に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO lanes VALUES (1,1,'012'),(1,2,'014'),(2,1,'069') RETURNING *",
            "result": {
              "names": ["race_id","lane_no","bib"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","012"],
                ["1","2","014"],
                ["2","1","069"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO lanes VALUES (2,1,'000')",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO lanes VALUES (NULL,2,'110')",
            "rejects": "23502"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO lanes VALUES (4,NULL,'117')",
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
            "label": "lanes の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'lanes'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["race_id","integer","1","true"],
                ["lane_no","integer","2","true"],
                ["bib","text","3","false"]
              ]
            }
          },
          {
            "label": "lanes の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'lanes'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM lanes",
            "result": {
              "names": ["race_id","lane_no","bib"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO lanes VALUES (NULL,2,'110')",
            "rejects": "23502"
          },
          {
            "label": "lanes に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO lanes VALUES (1,1,'012'),(1,2,'014'),(2,1,'069') RETURNING *",
            "result": {
              "names": ["race_id","lane_no","bib"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["1","1","012"],
                ["1","2","014"],
                ["2","1","069"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO lanes VALUES (2,1,'000')",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO lanes VALUES (4,NULL,'117')",
            "rejects": "23502"
          }
        ]
      }
    }
  ],
  "change": {}
});

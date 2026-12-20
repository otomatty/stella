import { checkSql } from "./check";

checkSql("q05", {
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
            "label": "details の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'details'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["code","text","3","false"]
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
              "names": ["order_id","line_no","code"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "details に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO details VALUES (4,1,'008'),(4,2,'008'),(8,1,'009') RETURNING *",
            "result": {
              "names": ["order_id","line_no","code"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["4","1","008"],
                ["4","2","008"],
                ["8","1","009"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO details VALUES (4,1,'009')",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO details VALUES (4,NULL,'017')",
            "rejects": "23502"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO details VALUES (NULL,4,'017')",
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
            "label": "details の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'details'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["order_id","integer","1","true"],
                ["line_no","integer","2","true"],
                ["code","text","3","false"]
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
              "names": ["order_id","line_no","code"],
              "types": ["数値","数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO details VALUES (4,NULL,'017')",
            "rejects": "23502"
          },
          {
            "label": "details に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO details VALUES (4,1,'008'),(4,2,'008'),(8,1,'009') RETURNING *",
            "result": {
              "names": ["order_id","line_no","code"],
              "types": ["数値","数値","文字列"],
              "rows": [
                ["4","1","008"],
                ["4","2","008"],
                ["8","1","009"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO details VALUES (4,1,'009')",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO details VALUES (NULL,4,'017')",
            "rejects": "23502"
          }
        ]
      }
    }
  ],
  "change": {}
});

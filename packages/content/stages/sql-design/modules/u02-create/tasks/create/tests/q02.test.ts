import { checkSql } from "./check";

checkSql("q02", {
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
            "label": "shelves の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'shelves'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["shelf_id","integer","1","true"],
                ["code","text","2","false"]
              ]
            }
          },
          {
            "label": "shelves の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'shelves'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1}"]
              ]
            }
          },
          {
            "label": "作成直後の表は空です。",
            "sql": "SELECT * FROM shelves",
            "result": {
              "names": ["shelf_id","code"],
              "types": ["数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "shelves に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO shelves VALUES (1,'007'), (2,'015') RETURNING *",
            "result": {
              "names": ["shelf_id","code"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","007"],
                ["2","015"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO shelves VALUES (1,'003')",
            "rejects": "23505"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO shelves VALUES (NULL,'104')",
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
            "label": "shelves の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'shelves'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["shelf_id","integer","1","true"],
                ["code","text","2","false"]
              ]
            }
          },
          {
            "label": "shelves の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'shelves'::regclass AND contype = 'p'",
            "result": {
              "names": ["contype","conkey"],
              "types": ["文字列","文字列"],
              "rows": [
                ["p","{1}"]
              ]
            }
          },
          {
            "label": "作成直後の表は空です。",
            "sql": "SELECT * FROM shelves",
            "result": {
              "names": ["shelf_id","code"],
              "types": ["数値","文字列"],
              "rows": []
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO shelves VALUES (NULL,'104')",
            "rejects": "23502"
          },
          {
            "label": "shelves に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO shelves VALUES (1,'007'), (2,'015') RETURNING *",
            "result": {
              "names": ["shelf_id","code"],
              "types": ["数値","文字列"],
              "rows": [
                ["1","007"],
                ["2","015"]
              ]
            }
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO shelves VALUES (1,'003')",
            "rejects": "23505"
          }
        ]
      }
    }
  ],
  "change": {}
});

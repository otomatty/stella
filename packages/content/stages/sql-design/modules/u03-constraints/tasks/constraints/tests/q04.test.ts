import { checkSql } from "./check";

checkSql("q04", {
  "tables": [],
  "ordered": false,
  "hint": "正しい行も入るか、未入力と0を両方試しましょう。",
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
            "label": "packs の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'packs'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["qty","integer","2","true"]
              ]
            }
          },
          {
            "label": "packs の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'packs'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM packs",
            "result": {
              "names": ["id","qty"],
              "types": ["数値","数値"],
              "rows": []
            }
          },
          {
            "label": "packs に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO packs VALUES (1,1),(2,12) RETURNING *",
            "result": {
              "names": ["id","qty"],
              "types": ["数値","数値"],
              "rows": [
                ["1","1"],
                ["2","12"]
              ]
            }
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO packs VALUES (3,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO packs VALUES (4,-1)",
            "rejects": "23514"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO packs VALUES (5,NULL)",
            "rejects": "23502"
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO packs VALUES (2,5)",
            "rejects": "23505"
          }
        ]
      }
    },
    {
      "key": "other",
      "title": "1以上なら大きな数量も登録でき、0・負の数・未入力を拒む",
      "checks": {
        "outputs": [
          []
        ],
        "observations": [
          {
            "label": "packs の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'packs'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["id","integer","1","true"],
                ["qty","integer","2","true"]
              ]
            }
          },
          {
            "label": "packs の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'packs'::regclass AND contype = 'p'",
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
            "sql": "SELECT * FROM packs",
            "result": {
              "names": ["id","qty"],
              "types": ["数値","数値"],
              "rows": []
            }
          },
          {
            "label": "packs に登録できるはずの行を確かめます。",
            "sql": "INSERT INTO packs VALUES (21,1000),(22,1) RETURNING *",
            "result": {
              "names": ["id","qty"],
              "types": ["数値","数値"],
              "rows": [
                ["21","1000"],
                ["22","1"]
              ]
            }
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO packs VALUES (23,0)",
            "rejects": "23514"
          },
          {
            "label": "範囲に入らない値を拒否します。",
            "sql": "INSERT INTO packs VALUES (24,-20)",
            "rejects": "23514"
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO packs VALUES (25,NULL)",
            "rejects": "23502"
          },
          {
            "label": "同じ番号または同じ組を重複して登録できないようにします。",
            "sql": "INSERT INTO packs VALUES (21,5)",
            "rejects": "23505"
          }
        ]
      }
    }
  ],
  "change": {}
});

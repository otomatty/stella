import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { test } from "vitest";
import { checkSql, compare } from "./check";
import { select } from "./results";
import { execute } from "./change";

checkSql("q07", {
  "tables": ["machines"],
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
            "label": "処理後の machines を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM machines",
            "result": {
              "names": ["machine_id","code","installed_on","state"],
              "types": ["数値","文字列","日付","文字列"],
              "rows": [
                ["1","A-2","2025-04-10","要点検"],
                ["4","A-3","2025-07-01","要点検"]
              ]
            }
          },
          {
            "label": "machines の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'machines'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["machine_id","integer","1","true"],
                ["code","text","2","true"],
                ["installed_on","date","3","true"],
                ["state","text","4","true"]
              ]
            }
          },
          {
            "label": "machines の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'machines'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO machines (machine_id,code,installed_on) VALUES(91,'A-12','2026-09-10') RETURNING state",
            "result": {
              "names": ["state"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO machines VALUES (92,'A-13','2026-09-11',NULL)",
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
            "label": "処理後の machines を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM machines",
            "result": {
              "names": ["machine_id","code","installed_on","state"],
              "types": ["数値","文字列","日付","文字列"],
              "rows": [
                ["22","B-2","2026-01-03","通常"],
                ["23","B-3","2026-04-05","通常"]
              ]
            }
          },
          {
            "label": "machines の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'machines'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["machine_id","integer","1","true"],
                ["code","text","2","true"],
                ["installed_on","date","3","true"],
                ["state","text","4","true"]
              ]
            }
          },
          {
            "label": "machines の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'machines'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO machines (machine_id,code,installed_on) VALUES(91,'A-12','2026-09-10') RETURNING state",
            "result": {
              "names": ["state"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO machines VALUES (92,'A-13','2026-09-11',NULL)",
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
            "label": "処理後の machines を確認しましょう。対象外の行と元の値も比べます。",
            "sql": "SELECT * FROM machines",
            "result": {
              "names": ["machine_id","code","installed_on","state"],
              "types": ["数値","文字列","日付","文字列"],
              "rows": []
            }
          },
          {
            "label": "machines の列名、型、列の順と必須条件を調べます。",
            "sql": "SELECT attname, format_type(atttypid, atttypmod) AS type, attnum, attnotnull FROM pg_attribute WHERE attrelid = 'machines'::regclass AND attnum > 0 AND NOT attisdropped",
            "result": {
              "names": ["attname","type","attnum","attnotnull"],
              "types": ["19","文字列","数値","真偽値"],
              "rows": [
                ["machine_id","integer","1","true"],
                ["code","text","2","true"],
                ["installed_on","date","3","true"],
                ["state","text","4","true"]
              ]
            }
          },
          {
            "label": "machines の主キーを確認しましょう。",
            "sql": "SELECT contype::text, conkey::text FROM pg_constraint WHERE conrelid = 'machines'::regclass AND contype = 'p'",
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
            "sql": "INSERT INTO machines (machine_id,code,installed_on) VALUES(91,'A-12','2026-09-10') RETURNING state",
            "result": {
              "names": ["state"],
              "types": ["文字列"],
              "rows": [
                ["未分類"]
              ]
            }
          },
          {
            "label": "未入力を拒否します。",
            "sql": "INSERT INTO machines VALUES (92,'A-13','2026-09-11',NULL)",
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

// この問でだけ必要な境界を、他の問題の入力データから分けて確かめる。
test("基準日の前日と当日で区分が変わり、既存の値が残る", async () => {
  const db = await PGlite.create();
  try {
    await db.exec(`
      CREATE TABLE machines (machine_id integer NOT NULL, code text NOT NULL, installed_on date NOT NULL, PRIMARY KEY (machine_id));
      INSERT INTO machines VALUES
        (25, 'M-1', '2025-12-31'),
        (26, 'M-2', '2026-01-01');
    `);
    const sql = readFileSync("src/q07/answer.sql", "utf8");
    await execute(db, sql, { transaction: "COMMIT" });
    const actual = await select(db, "SELECT * FROM machines");
    compare(
      actual,
      {
        "names": ["machine_id","code","installed_on","state"],
        "types": ["数値","文字列","日付","文字列"],
        "rows": [
          ["25","M-1","2025-12-31","要点検"],
          ["26","M-2","2026-01-01","通常"]
        ]
      },
      false,
      "基準日の前日と当日で区分が変わり、既存の値が残る",
    );
  } finally {
    await db.close();
  }
});

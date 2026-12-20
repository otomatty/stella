import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { test } from "vitest";
import { checkSql, compare } from "./check";
import { select } from "./results";

checkSql("q07", {
  "tables": ["expected","issued"],
  "ordered": true,
  "hint": "左右の一覧のどちらが基準か、同じ行をいくつ残すか見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["user_id","kind"],
        "types": ["数値","文字列"],
        "rows": [
          ["2","A"],
          ["5","B"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["user_id","kind"],
        "types": ["数値","文字列"],
        "rows": [
          ["4","A"],
          ["5","C"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["user_id","kind"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

// この問でだけ必要な境界を、他の問題の入力データから分けて確かめる。
test("同じ券が複数余るときも、余った枚数分の行を残す", async () => {
  const db = await PGlite.create();
  try {
    await db.exec(`
      CREATE TABLE expected (user_id integer NOT NULL, kind text NOT NULL);
      INSERT INTO expected VALUES
        (3, 'A'),
        (4, 'B');
      CREATE TABLE issued (user_id integer NOT NULL, kind text NOT NULL);
      INSERT INTO issued VALUES
        (3, 'A'),
        (4, 'B'),
        (3, 'A'),
        (3, 'A'),
        (3, 'C');
    `);
    const sql = readFileSync("src/q07/answer.sql", "utf8");
    const actual = await select(db, sql);
    compare(
      actual,
      {
        "names": ["user_id","kind"],
        "types": ["数値","文字列"],
        "rows": [
          ["3","A"],
          ["3","A"],
          ["3","C"]
        ]
      },
      true,
      "同じ券が複数余るときも、余った枚数分の行を残す",
    );
  } finally {
    await db.close();
  }
});

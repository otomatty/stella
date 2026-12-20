import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { test } from "vitest";
import { checkSql, compare } from "./check";
import { select } from "./results";

checkSql("q07", {
  "tables": ["receipts"],
  "ordered": false,
  "hint": "承認された番号と元の状態を一つずつ照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["n"],
        "types": ["数値"],
        "rows": [
          ["1"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["n"],
        "types": ["数値"],
        "rows": [
          ["0"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["n"],
        "types": ["数値"],
        "rows": [
          ["0"]
        ]
      }
    }
  ]
});

// この問でだけ必要な境界を、他の問題の入力データから分けて確かめる。
test("4条件の一つだけが異なるレシートを数えない", async () => {
  const db = await PGlite.create();
  try {
    await db.exec(`
      CREATE TABLE receipts (receipt_id integer NOT NULL, counter text NOT NULL, yen integer NOT NULL, state text NOT NULL);
      INSERT INTO receipts VALUES
        (14, '東', 2500, '保留'),
        (14, '西', 2500, '確定'),
        (14, '東', 2600, '確定'),
        (15, '東', 2500, '確定');
    `);
    const sql = readFileSync("src/q07/answer.sql", "utf8");
    const actual = await select(db, sql);
    compare(
      actual,
      {
        "names": ["n"],
        "types": ["数値"],
        "rows": [
          ["0"]
        ]
      },
      false,
      "4条件の一つだけが異なるレシートを数えない",
    );
  } finally {
    await db.close();
  }
});

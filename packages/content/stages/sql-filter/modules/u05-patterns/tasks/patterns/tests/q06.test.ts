import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { test } from "vitest";
import { checkSql, compare } from "./check";
import { select } from "./results";

checkSql("q06", {
  "tables": ["circulation"],
  "ordered": false,
  "hint": "候補の範囲と、先頭だけか途中の文字も探すかを見直しましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["loan_id","title"],
        "types": ["数値","文字列"],
        "rows": [
          ["11","空の図鑑"],
          ["13","空の地図"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["loan_id","title"],
        "types": ["数値","文字列"],
        "rows": [
          ["17","空の町"],
          ["18","空の図鑑"],
          ["19","空の図鑑"],
          ["13","空港"]
        ]
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["loan_id","title"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

// この問でだけ必要な境界を、他の問題の入力データから分けて確かめる。
test("分野が同じとき、先頭の文字と途中の文字を区別できる", async () => {
  const db = await PGlite.create();
  try {
    await db.exec(`
      CREATE TABLE circulation (loan_id integer NOT NULL, member_id integer NOT NULL, title text NOT NULL, genre text NOT NULL, due_on date NOT NULL, returned_on date);
      INSERT INTO circulation VALUES
        (81, 3, '夏の空', '自然', '2026-05-08', NULL),
        (82, 7, '空', '旅行', '2026-05-07', NULL),
        (83, 9, '空を飛ぶ', '文学', '2026-04-13', NULL),
        (84, 9, '空から見る町', '自然', '2026-06-12', NULL);
    `);
    const sql = readFileSync("src/q06/answer.sql", "utf8");
    const actual = await select(db, sql);
    compare(
      actual,
      {
        "names": ["loan_id","title"],
        "types": ["数値","文字列"],
        "rows": [
          ["82","空"],
          ["84","空から見る町"]
        ]
      },
      false,
      "分野が同じとき、先頭の文字と途中の文字を区別できる",
    );
  } finally {
    await db.close();
  }
});

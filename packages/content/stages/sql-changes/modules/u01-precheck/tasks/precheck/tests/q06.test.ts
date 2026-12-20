import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { test } from "vitest";
import { checkSql, compare } from "./check";
import { select } from "./results";

checkSql("q06", {
  "tables": ["drafts"],
  "ordered": false,
  "hint": "承認された番号と元の状態を一つずつ照らしましょう。",
  "cases": [
    {
      "key": "example",
      "title": "例の表で、列と行が依頼に合う",
      "result": {
        "names": ["draft_id","code"],
        "types": ["数値","文字列"],
        "rows": [
          ["7","007"]
        ]
      }
    },
    {
      "key": "other",
      "title": "番号、登録順、値や件数が変わっても依頼に合う",
      "result": {
        "names": ["draft_id","code"],
        "types": ["数値","文字列"],
        "rows": []
      }
    },
    {
      "key": "empty",
      "title": "該当する記録がない場合も正しい",
      "result": {
        "names": ["draft_id","code"],
        "types": ["数値","文字列"],
        "rows": []
      }
    }
  ]
});

// この問でだけ必要な境界を、他の問題の入力データから分けて確かめる。
test("番号とコードが一致しても、状態が変わった登録は含めない", async () => {
  const db = await PGlite.create();
  try {
    await db.exec(`
      CREATE TABLE drafts (draft_id integer NOT NULL, code text NOT NULL, state text NOT NULL, PRIMARY KEY (draft_id));
      INSERT INTO drafts VALUES
        (7, '007', '確定'),
        (8, '007', '仮');
    `);
    const sql = readFileSync("src/q06/answer.sql", "utf8");
    const actual = await select(db, sql);
    compare(
      actual,
      {
        "names": ["draft_id","code"],
        "types": ["数値","文字列"],
        "rows": []
      },
      false,
      "番号とコードが一致しても、状態が変わった登録は含めない",
    );
  } finally {
    await db.close();
  }
});

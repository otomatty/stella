import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, test } from "vitest";

const types = { integer: 23, text: 25, date: 1082 };
type Table = {
  columns: Record<string, keyof typeof types>;
  example: (string | number)[][];
  other: (string | number)[][];
};

function explain(error: unknown): Error {
  const { code, position, message } = error as {
    code?: string;
    position?: string;
    message: string;
  };
  const description: Record<string, string> = {
    "42703": "その列が見つかりません。表の列名を見比べましょう。",
    "42P01": "その表が見つかりません。表名のつづりを確かめましょう。",
    "42601": "文の書き方を確かめましょう。SQLは1文だけ書きます。",
    "25006": "この問題では表を変更せず、読み取ります。",
  };
  const where = position ? "（先頭から" + position + "文字目付近）" : "";
  return new Error(
    (description[code ?? ""] ?? "SQLを実行できませんでした。") + where + " " + message,
  );
}

// 作問側で定義した表だけをその都度作り直す。受講者のSQLは読み取り専用で1文ずつ実行する。
export function checkSelect(id: string, tables: Record<string, Table>, output: Table) {
  const wanted = Object.keys(output.columns);
  let db: PGlite;
  beforeAll(async () => {
    db = await PGlite.create();
    for (const [name, table] of Object.entries(tables)) {
      const schema = Object.entries(table.columns).map(([key, type]) => key + " " + type);
      await db.exec("CREATE TABLE " + name + " (" + schema.join(", ") + ")");
    }
  });
  afterAll(async () => {
    await db?.close();
  });

  const cases = [
    ["example", "問題文の例と列、件数、値が合う"],
    ["other", "値や行数の違う表でも各記録を取り出せる"],
    ["empty", "元の表が空でも見出しが正しく、結果が0行になる"],
  ] as const;
  for (const [key, title] of cases) {
    test(title, async ({ task }) => {
      const path = "src/" + id + "/answer.sql";
      let sql: string;
      try {
        sql = readFileSync(path, "utf8");
      } catch {
        throw new Error(path + " を開けません。ファイルの名前と保存場所を確認しましょう。");
      }
      if (!sql.replace(/--[^\n]*/g, "").trim())
        throw new Error(path + " にSQLを書いて保存しましょう。");
      for (const [name, table] of Object.entries(tables)) {
        await db.exec("TRUNCATE " + name);
        if (key === "empty") continue;
        for (const row of table[key]) {
          const params = row.map((_, i) => "$" + (i + 1));
          await db.query("INSERT INTO " + name + " VALUES (" + params.join(", ") + ")", row);
        }
      }
      const result = await db
        .transaction(async (tx) => {
          await tx.exec("SET TRANSACTION READ ONLY");
          return tx.query<unknown[]>(sql, [], {
            rowMode: "array",
            // 日付を時刻に変換すると、実行した地域で表示が変わる。
            parsers: { [types.date]: (value) => value },
          });
        })
        .catch((error) => {
          throw explain(error);
        });
      if (result.command !== "SELECT") throw new Error("表の内容を読み取るSQLを1文書きましょう。");
      const names = result.fields.map((field) => field.name);
      // 例の実行結果だけを拡張のパネルに渡す。採点には表示用に短くする前のデータを使う。
      if (key === "example" && names.length <= 10 && result.rows.length <= 20) {
        const rows = result.rows.map((row) =>
          row.map((v) => (v === null ? "NULL" : String(v).slice(0, 120))),
        );
        Object.assign(task.meta, { stellaSql: { columns: names, rows } });
      }
      if (names.length !== wanted.length || names.some((n, i) => n !== wanted[i])) {
        throw new Error(
          "列の数、名前、順番を確かめましょう。必要な列は " +
            wanted.join(", ") +
            " です。今の結果は " +
            names.join(", ") +
            " です。",
        );
      }
      for (const [i, field] of result.fields.entries()) {
        if (field.dataTypeID !== types[output.columns[wanted[i]]]) {
          throw new Error(wanted[i] + " の型が変わっています。元の列の値をそのまま返しましょう。");
        }
      }
      const expected = key === "empty" ? [] : output[key];
      if (result.rows.length !== expected.length) {
        throw new Error(
          "必要な行は" +
            expected.length +
            "件、今の結果は" +
            result.rows.length +
            "件です。表の選び方と、同じ値の行も残っているかを確かめましょう。",
        );
      }
      // 行順は自由。行内の対応と、同じ値が出た回数は保つ。
      const sorted = (rows: unknown[][]) => rows.map((row) => JSON.stringify(row)).sort();
      const actual = sorted(result.rows);
      if (sorted(expected).some((row, i) => row !== actual[i])) {
        throw new Error(
          "結果の値が違います。読む表と、元の1行にあった値の組み合わせを確かめましょう。",
        );
      }
    });
  }
}

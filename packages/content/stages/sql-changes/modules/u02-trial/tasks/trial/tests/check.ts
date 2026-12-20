import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, test } from "vitest";
import { select, type Snapshot } from "./results";
import { execute, observe, type Rules, type Checks } from "./change";

type Example = {
  key: string;
  title: string;
  result?: Snapshot;
  checks?: Checks;
};

type Exercise = {
  tables: string[];
  ordered: boolean;
  hint: string;
  cases: Example[];
  change?: Rules;
};

const inputs: Record<string, Record<string, string>> = JSON.parse(
  readFileSync("tests/data.json", "utf8"),
);

function explain(problem: unknown): Error {
  if (!(problem instanceof Error)) return new Error(String(problem));
  const { code, position, message } = problem as Error & { code?: string; position?: string };
  if (!code) return problem;
  const tips: Record<string, string> = {
    "42703": "列が見つかりません。名前と、その列を持つ表を確かめましょう。",
    "42P01": "表の名前と別名を確認しましょう。",
    "42702": "同じ列名が複数あります。表の名前か別名を添えましょう。",
    "42601": "区切りと句の順番、依頼された文の数を確かめましょう。",
    "42803": "まとめる単位と、返す列の関係を確かめましょう。",
    "42883": "比較や計算に使う値の型と関数を確認しましょう。",
    "22012": "0で割ろうとしています。分母が0のときの扱いを決めましょう。",
    "25006": "この問題では表を変更せず、読み取ります。",
    "23505": "同じ番号や組を重ねて登録していませんか。",
    "23503": "参照する番号と登録の順番を確認しましょう。",
    "23514": "条件に合わない値を入れようとしています。",
    "23502": "必須の列に値が入っていません。",
  };
  const where = position ? "（先頭から" + position + "文字目付近）" : "";
  return new Error((tips[code] ?? "SQLを実行できませんでした。") + where + " " + message);
}

export function compare(actual: Snapshot, expected: Snapshot, ordered: boolean, context: string) {
  if (JSON.stringify(actual.names) !== JSON.stringify(expected.names)) {
    throw new Error(
      context +
        "　列の数、名前、順番を確かめましょう。必要な列は " +
        expected.names.join(", ") +
        " です。今の結果は " +
        actual.names.join(", ") +
        " です。",
    );
  }
  const wrongType = expected.types.findIndex((t, i) => actual.types[i] !== t);
  if (wrongType >= 0) {
    throw new Error(
      context +
        "　" +
        actual.names[wrongType] +
        " は" +
        expected.types[wrongType] +
        "で返します。現在は" +
        actual.types[wrongType] +
        "です。",
    );
  }
  if (actual.rows.length !== expected.rows.length) {
    throw new Error(
      context +
        "　必要な行は" +
        expected.rows.length +
        "件、今の結果は" +
        actual.rows.length +
        "件です。",
    );
  }
  // 順不同でも行内の組と、同じ行が現れた回数を保つ。
  const serialize = (output: Snapshot) => output.rows.map((row) => JSON.stringify(row));
  const received = serialize(actual);
  const wanted = serialize(expected);
  if (
    ordered &&
    received.some((v, i) => v !== wanted[i]) &&
    JSON.stringify([...received].sort()) === JSON.stringify([...wanted].sort())
  ) {
    throw new Error(
      context + "　値はそろいました。行の順序と同じ値のときの並べ方を見直しましょう。",
    );
  }
  if (!ordered) {
    received.sort();
    wanted.sort();
  }
  const wrong = wanted.findIndex((v, i) => v !== received[i]);
  if (wrong >= 0) {
    throw new Error(
      context +
        "　" +
        (ordered ? wrong + 1 + "行目" : "行の組と出現回数") +
        "を見直しましょう。必要な値の例は " +
        wanted[wrong] +
        " です。",
    );
  }
}

export function checkSql(id: string, spec: Exercise) {
  let db: PGlite;
  beforeAll(async () => {
    db = await PGlite.create();
  });
  afterAll(async () => {
    await db?.close();
  });

  for (const scenario of spec.cases) {
    test(scenario.title, async ({ task }) => {
      const path = "src/" + id + "/answer.sql";
      const sql = readFileSync(path, "utf8");
      if (!sql.replace(/--[^\n]*/g, "").trim())
        throw new Error(path + " にSQLを書いて保存しましょう。");
      const show = (value: Snapshot) => {
        if (scenario.key !== "example" || value.names.length > 10 || value.rows.length > 20) return;
        const rows = value.rows.map((r) => r.map((v) => (v ?? "NULL").slice(0, 120)));
        Object.assign(task.meta, { stellaSql: { columns: value.names, rows } });
      };
      // この問題のメモリー上の表だけを初期化。前の問や前のケースの変更は引き継がない。
      const input = spec.tables.map((name) => inputs[name][scenario.key]).join("\n");
      await db.exec(
        "DROP SCHEMA public CASCADE; CREATE SCHEMA public; SET TIME ZONE 'Asia/Tokyo';\n" + input,
      );
      try {
        if (spec.change && scenario.checks) {
          const { failure, outputs, observations } = scenario.checks;
          for (const [index, expected] of outputs.entries()) {
            const actual = await execute(db, sql, spec.change, failure);
            if (index === 0 && actual.length) show(actual.at(-1)!);
            if (actual.length !== expected.length) {
              throw new Error(
                "列を返す結果が" +
                  expected.length +
                  "個必要です。変更した行や確認用の検索を見直しましょう。",
              );
            }
            expected.forEach((out, j) =>
              compare(actual[j], out, spec.ordered, index + 1 + "回目の実行　" + spec.hint),
            );
          }
          for (const [i, probe] of observations.entries()) {
            const result = await observe(db, probe);
            if (probe.result && result) {
              if (!outputs[0].length && i === 0) show(result);
              compare(result, probe.result, false, probe.label);
            } else if (probe.result)
              throw new Error(probe.label + "　結果を読み取れませんでした。");
          }
          return;
        }
        if (!scenario.result) throw new Error("採点用の結果を読み込めませんでした。");
        const actual = await select(db, sql);
        show(actual);
        compare(actual, scenario.result, spec.ordered, spec.hint);
      } catch (error) {
        throw explain(error);
      }
    });
  }
}

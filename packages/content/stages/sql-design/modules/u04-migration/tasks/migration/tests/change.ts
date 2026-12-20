import type { PGlite, Results } from "@electric-sql/pglite";
import { options, snapshot, type Snapshot } from "./results";

export type Rules = {
  transaction?: "COMMIT" | "ROLLBACK";
  twice?: boolean;
  single?: boolean;
  readAfter?: boolean;
  plan?: boolean;
};
type Probe = { sql: string; label: string; rejects?: string };
export type Checks = {
  failure?: string;
  outputs: Snapshot[][];
  observations: (Probe & { result?: Snapshot })[];
};

async function rollback(db: PGlite) {
  await db.exec("ROLLBACK");
}

export async function execute(
  db: PGlite,
  sql: string,
  rule: Rules,
  failure?: string,
): Promise<Snapshot[]> {
  let results: Results[];
  try {
    results = await db.exec(sql, options);
  } catch (e) {
    await rollback(db);
    if (failure && (e as { code?: string }).code === failure) return [];
    throw e;
  }
  if (failure)
    throw new Error("履歴の記録が失敗する場合です。変更と履歴の両方に取り組みましょう。");
  const commands = results.map((r) => r.command ?? "");
  if (rule.single && commands.length !== 1) throw new Error("一つの文にまとめましょう。");
  if (rule.transaction) {
    const markers = commands.filter((c) => ["BEGIN", "COMMIT", "ROLLBACK"].includes(c));
    if (commands[0] !== "BEGIN" || markers.length !== 2 || markers[1] !== rule.transaction) {
      await rollback(db);
      throw new Error("指定のまとまりを一つ作り、最後の確定または取り消しを確かめましょう。");
    }
    const end = commands.indexOf(rule.transaction);
    if (rule.readAfter && !commands.slice(end + 1).includes("SELECT")) {
      throw new Error("確定または取り消しの後に、表を読み直す検索が必要です。");
    }
    if (commands.slice(end + 1).some((c) => c !== "SELECT")) {
      throw new Error("変更する処理はすべて確定または取り消しの前に行います。");
    }
  } else if (commands.includes("BEGIN") && !commands.includes("COMMIT")) {
    await rollback(db);
    throw new Error("変更の確定が終わっていません。");
  }
  if (
    rule.plan &&
    (!commands.includes("EXPLAIN") || commands.indexOf("EXPLAIN") > commands.indexOf("SELECT"))
  )
    throw new Error("検索の計画も調べましょう。");
  // 行数だけの応答と、データ量や環境に左右される計画の文面は比べない。
  return results.filter((r) => r.fields.length > 0 && r.command !== "EXPLAIN").map(snapshot);
}

export async function observe(db: PGlite, probe: Probe): Promise<Snapshot | undefined> {
  try {
    const result = (await db.exec(probe.sql, options)).at(-1);
    if (probe.rejects) throw new Error(probe.label + "　拒否されるはずの登録ができました。");
    return result?.fields.length ? snapshot(result) : undefined;
  } catch (e) {
    const { code, message } = e as { code?: string; message: string };
    if (code && code === probe.rejects) return;
    throw new Error(probe.label + "　" + message);
  }
}

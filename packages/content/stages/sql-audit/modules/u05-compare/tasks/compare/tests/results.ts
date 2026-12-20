import type { Results, PGlite } from "@electric-sql/pglite";

export type Snapshot = {
  names: string[];
  types: string[];
  rows: (string | null)[][];
};

// 金額を浮動小数点に丸めず、日付をPCの地域で変換せずに比較する。
const raw = (s: string) => s;
export const options = {
  rowMode: "array" as const,
  parsers: {
    20: raw,
    21: raw,
    23: raw,
    700: raw,
    701: raw,
    1700: raw,
    1082: raw,
    1114: raw,
    1184: raw,
  },
};

const family = (id: number) =>
  [20, 21, 23, 700, 701, 1700].includes(id)
    ? "数値"
    : [25, 1042, 1043].includes(id)
      ? "文字列"
      : (({ 1082: "日付", 1114: "日時", 1184: "時点", 16: "真偽値" } as Record<number, string>)[
          id
        ] ?? String(id));

export function snapshot(result: Results<unknown>): Snapshot {
  const names = result.fields.map((field) => field.name);
  const types = result.fields.map((field) => family(field.dataTypeID));
  const rows = result.rows.map((row) => {
    // exec の型定義は rowMode が array の場合も行をオブジェクトとして扱う。
    if (!Array.isArray(row)) throw new Error("結果の列を取り出せませんでした。");
    return row.map((cell: unknown, i) => {
      if (cell === null) return null;
      const value = String(cell);
      return types[i] === "数値" && value.includes(".") && !/[Ee]/.test(value)
        ? value.replace(/0+$/, "").replace(/\.$/, "")
        : value;
    });
  });
  return { names, types, rows };
}

export async function select(db: PGlite, sql: string): Promise<Snapshot> {
  const result = await db.transaction(async (tx) => {
    await tx.exec("SET TRANSACTION READ ONLY");
    return tx.query<unknown[]>(sql, [], options);
  });
  if (result.command !== "SELECT") throw new Error("読み取るSQLを1文だけ書きましょう。");
  return snapshot(result);
}

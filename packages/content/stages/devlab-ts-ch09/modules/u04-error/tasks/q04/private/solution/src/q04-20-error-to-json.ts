// 問20 error が Error なら { name, message }（name はエラーの name）、そうでなければ { name: "Unknown", message: String(error) } を返す
//     例: errorToJson(new NotFoundError("ユーザー")) → { name: "NotFoundError", message: "ユーザー が見つかりません" }
// 引数と戻り値に型注釈を付けます。
// エラーの種類は instanceof で見分けます。

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

export class NotFoundError extends HttpError {
  constructor(resource: string) {
    super(404, `${resource} が見つかりません`);
    this.name = "NotFoundError";
  }
}

export function errorToJson(error: unknown): { name: string; message: string } {
  if (error instanceof Error) {
    return { name: error.name, message: error.message };
  }
  return { name: "Unknown", message: String(error) };
}

export function dailyErrors(
  events: readonly { at: Date; error: unknown }[],
): Map<string, { name: string; message: string }[]> {
  const out = new Map<string, { name: string; message: string }[]>();
  const known = new Map<string, Set<string>>();
  for (const { at, error } of events) {
    if (Number.isNaN(at.getTime())) {
      continue;
    }
    const day = `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, "0")}-${String(at.getDate()).padStart(2, "0")}`;
    const entries: unknown[] = error instanceof AggregateError ? error.errors : [error];
    for (const e of entries) {
      const row = errorToJson(e);
      const id = JSON.stringify([row.name, row.message]);
      const seen = known.get(day) ?? new Set<string>();
      if (seen.has(id)) {
        continue;
      }
      seen.add(id);
      known.set(day, seen);
      const rows = out.get(day) ?? [];
      rows.push(row);
      out.set(day, rows);
    }
  }
  return out;
}

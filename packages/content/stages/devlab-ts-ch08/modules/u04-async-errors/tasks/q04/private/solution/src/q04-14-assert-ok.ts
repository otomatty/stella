// 問14 task（ApiResult で解決する）を待ち、ok なら status を返す。ok でなければ `HTTP 500` の形の Error を投げる
//     例: assertOk(() => Promise.resolve({ ok: false, status: 500 })) → Error("HTTP 500") で失敗する
// async と await を使ってください。

export type ApiResult = { ok: boolean; status: number };

export async function assertOk(task: () => Promise<ApiResult>): Promise<number> {
  const result = await task();
  if (!result.ok) {
    throw new Error(`HTTP ${result.status}`);
  }
  return result.status;
}

export async function firstOk(
  tasks: readonly (() => Promise<ApiResult>)[],
): Promise<number | undefined> {
  for (const task of tasks) {
    try {
      return await assertOk(task);
    } catch {
      continue;
    }
  }
  return undefined;
}

export async function firstStatus(urls: readonly string[]): Promise<number | undefined> {
  return await firstOk(urls.map((url) => () => fetch(url)));
}

// 問題
// Promise.all で100件の取得を一度に始めると、相手のサーバーに負担をかけたり、制限に引っかかったりします。
// 同時に実行する数を limit 個までにして、すべての要素を処理する関数 mapWithLimit を書いてください。
//
// mapWithLimit(items, limit, fn)
// - items のそれぞれについて fn(要素) を呼び、結果の配列を items の順で返す
// - 実行中（呼んだがまだ終わっていない）の fn が、同時に limit 個を超えないようにする
// - 1つ終わったら、すぐに次の要素の fn を始める（limit 個ずつ区切って、全部終わるのを待ってから次、ではない）
// - fn が1つでも失敗したら、その失敗をそのまま投げる
// - limit が1未満なら Error を投げる
// 型変数を使い、items と fn の戻り値の型に合わせて戻り値の型が変わるようにする
//
// ヒント: limit 個の「作業者」を用意し、それぞれが「まだ始めていない次の要素」を取っては fn を待つ、をくり返す
//
// 説明すること（答えは、この下に // のコメントで書く）
// - 「limit 個ずつ区切って Promise.all で待つ」書き方と比べて、どんなときに速くなるか

export async function mapWithLimit<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("limit は1以上にしてください");
  }
  const results: R[] = [];
  // 作業者どうしで同じイテレーターを共有し、まだ始めていない要素を1つずつ取り出す
  const queue = items.entries();
  const worker = async () => {
    for (const [index, item] of queue) {
      results[index] = await fn(item);
    }
  };
  const workerCount = Math.min(limit, items.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}

export async function mapRetried<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<{ values: R[]; failed: number[] }> {
  const rows = await mapWithLimit(
    items,
    limit,
    async (item): Promise<{ ok: true; value: R } | { ok: false }> => {
      try {
        return { ok: true, value: await fn(item) };
      } catch {
        try {
          return { ok: true, value: await fn(item) };
        } catch {
          return { ok: false };
        }
      }
    },
  );
  const values: R[] = [];
  const failed: number[] = [];
  for (const [i, row] of rows.entries()) {
    if (row.ok) {
      values.push(row.value);
    } else {
      failed.push(i);
    }
  }
  return { values, failed };
}

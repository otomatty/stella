// 問14 Promise.all と then で、すべての値の合計を返す。空なら 0
//     例: sumOfAll([Promise.resolve(1), Promise.resolve(2)]) → 3 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function sumOfAll(promises: Promise<number>[]): Promise<number> {
  return Promise.all(promises).then((values) => values.reduce((sum, n) => sum + n, 0));
}

export function sumOr(promises: Promise<number>[], fallback: number): Promise<number> {
  return sumOfAll(promises.map((p) => p.catch(() => fallback)));
}

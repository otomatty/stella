// 問8 a の then の中で b の then を呼び、2つの値の合計を返す（Promise.all は使わない）
//     例: addBoth(Promise.resolve(1), Promise.resolve(2)) → 3 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function addBoth(a: Promise<number>, b: () => Promise<number>): Promise<number> {
  return a.then((x) => b().then((y) => x + y));
}

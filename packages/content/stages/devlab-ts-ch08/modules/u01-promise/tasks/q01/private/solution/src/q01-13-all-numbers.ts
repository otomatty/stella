// 問13 Promise.all で、すべての値の配列を返す
//     例: allNumbers([Promise.resolve(1), Promise.resolve(2)]) → [1, 2] で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function allNumbers(promises: Promise<number>[]): Promise<number[]> {
  return Promise.all(promises);
}

export function firstDouble(promises: Promise<number>[]): Promise<number | undefined> {
  return allNumbers(promises).then((values) => {
    const first = values[0];
    return first === undefined ? undefined : first * 2;
  });
}

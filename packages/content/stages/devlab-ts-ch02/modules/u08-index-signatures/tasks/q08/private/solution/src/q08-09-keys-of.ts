// 問9 キーを並べた配列を返す
//     例: keysOf({ a: 1, b: 2 }) → ["a", "b"]
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーの一覧を取得するには Object.keys を使います。
export function keysOf(record: { [key: string]: number }): string[] {
  return Object.keys(record);
}

export function availableKeys(stock: { [key: string]: number }, minimum: number): string[] {
  const result: string[] = [];
  for (const key of keysOf(stock)) {
    if ((stock[key] ?? 0) >= minimum) {
      result.push(key);
    }
  }
  return result;
}

// 問9 { a, b } の合計
//     例: sumOfPair({ a: 2, b: 5 }) → 7
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。

export function sumOfPair({ a, b }: { a: number; b: number }): number {
  return a + b;
}

export function weighted({ a, b }: { a: number; b: number }, scale = 1): number {
  return sumOfPair({ a, b }) * scale;
}

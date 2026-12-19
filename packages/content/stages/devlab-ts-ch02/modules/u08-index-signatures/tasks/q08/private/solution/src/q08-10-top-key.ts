// 問10 値がいちばん大きいキーを返す。同じなら先に出てきたキー。空なら undefined
//     例: topKey({ a: 1, b: 3, c: 2 }) → "b"
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーと値を順に見るには Object.entries を使います。
export function topKey(record: { [key: string]: number }): string | undefined {
  let top: string | undefined;
  let best = -Infinity;
  for (const [key, value] of Object.entries(record)) {
    if (top === undefined || value > best) {
      top = key;
      best = value;
    }
  }
  return top;
}

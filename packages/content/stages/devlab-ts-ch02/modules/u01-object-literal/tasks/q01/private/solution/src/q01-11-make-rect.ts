// 問11 width と height から、長方形のオブジェクト { width, height } を作る
//     例: makeRect(3, 4) → { width: 3, height: 4 }
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function makeRect(width: number, height: number): { width: number; height: number } {
  return { width, height };
}

export function fromCorners(
  a: { x: number; y: number },
  b: { x: number; y: number },
): { width: number; height: number } {
  return makeRect(Math.abs(b.x - a.x), Math.abs(b.y - a.y));
}

// 問10 長方形 { width, height } の面積を返す
//     例: rectArea({ width: 3, height: 4 }) → 12
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function rectArea(rect: { width: number; height: number }): number {
  return rect.width * rect.height;
}

export function tileCount(rect: { width: number; height: number }, area: number): number {
  return Math.ceil(rectArea(rect) / area);
}

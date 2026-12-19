// 問19 r、g、b から、色のオブジェクト { r, g, b } を作る
//     例: makeColor(0, 128, 255) → { r: 0, g: 128, b: 255 }
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function makeColor(r: number, g: number, b: number): { r: number; g: number; b: number } {
  return { r, g, b };
}

export function blend(
  a: { r: number; g: number; b: number },
  b: { r: number; g: number; b: number },
): { r: number; g: number; b: number } {
  function valid(n: number): boolean {
    return Number.isInteger(n) && n >= 0 && n <= 255;
  }
  if (!valid(a.r) || !valid(a.g) || !valid(a.b) || !valid(b.r) || !valid(b.g) || !valid(b.b)) {
    throw new Error("範囲外");
  }
  const r = Math.round((a.r + b.r) / 2);
  const g = Math.round((a.g + b.g) / 2);
  const blue = Math.round((a.b + b.b) / 2);
  return makeColor(r, g, blue);
}

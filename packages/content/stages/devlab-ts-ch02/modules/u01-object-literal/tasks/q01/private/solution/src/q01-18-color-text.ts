// 問18 色 { r, g, b } を「rgb(r, g, b)」の文字列にする
//     例: colorText({ r: 255, g: 0, b: 0 }) → "rgb(255, 0, 0)"
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function colorText(color: { r: number; g: number; b: number }): string {
  return `rgb(${color.r}, ${color.g}, ${color.b})`;
}

export function safeColor(color: { r: number; g: number; b: number }): string {
  const r = color.r;
  const g = color.g;
  const b = color.b;
  if (
    !Number.isInteger(r) ||
    !Number.isInteger(g) ||
    !Number.isInteger(b) ||
    r < 0 ||
    r > 255 ||
    g < 0 ||
    g > 255 ||
    b < 0 ||
    b > 255
  ) {
    return "範囲外";
  }
  return colorText(color);
}

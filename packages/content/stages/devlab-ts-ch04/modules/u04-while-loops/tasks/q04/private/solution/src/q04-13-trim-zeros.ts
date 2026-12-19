// 問13 先頭の「0」を取り除く。すべて 0 なら "0" を返す
//     例: trimZeros("00120") → "120"
// 引数と戻り値に型注釈を付けます。
// 繰り返しには while 文を使います。
export function trimZeros(text: string): string {
  let start = 0;
  while (start < text.length - 1 && text[start] === "0") {
    start++;
  }
  return text.slice(start);
}

export function matchesCode(a: string, b: string): boolean {
  const x = a.trim();
  const y = b.trim();
  return /^\d+$/.test(x) && /^\d+$/.test(y) && trimZeros(x) === trimZeros(y);
}

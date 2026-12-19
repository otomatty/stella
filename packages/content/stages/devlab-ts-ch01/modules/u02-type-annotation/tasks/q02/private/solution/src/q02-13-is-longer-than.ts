// 問13 text の文字数が length より多ければ true を返す
//     例: isLongerThan("hello", 3) → true
// 戻り値には型注釈を付けてください。
export function isLongerThan(text: string, length: number): boolean {
  return text.length > length;
}

export function fitsLabel(text: string, min: number, max: number): boolean {
  return text.length >= min && !isLongerThan(text, max);
}

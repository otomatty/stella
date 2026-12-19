// 問11 空の文字列なら true
//     例: isEmpty("") → true
// 戻り値には型注釈を付けてください。
// 判定式の結果を return の1行で返せます。
export function isEmpty(text: string): boolean {
  return text.length === 0;
}

export function hasBothNames(first: string, last: string): boolean {
  return !isEmpty(first.trim()) && !isEmpty(last.trim());
}

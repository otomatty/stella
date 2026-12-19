// 問9 どちらか1つでも true なら true
//     例: either(false, true) → true
// 戻り値には型注釈を付けてください。
// 判定式の結果を return の1行で返せます。
export function either(a: boolean, b: boolean): boolean {
  return a || b;
}

export function isClosed(day: number, holiday: boolean, special: boolean): boolean {
  return !special && either(day === 0 || day === 6, holiday);
}

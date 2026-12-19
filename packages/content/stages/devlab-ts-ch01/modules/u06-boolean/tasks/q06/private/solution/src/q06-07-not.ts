// 問7 逆の真偽値を返す
//     例: not(true) → false
// 戻り値には型注釈を付けてください。
// 判定式の結果を return の1行で返せます。
export function not(value: boolean): boolean {
  return !value;
}

export function needsGuardian(age: number, accompanied: boolean): boolean {
  return age < 18 && not(accompanied);
}

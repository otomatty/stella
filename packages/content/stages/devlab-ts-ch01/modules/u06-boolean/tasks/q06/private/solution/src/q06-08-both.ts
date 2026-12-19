// 問8 2つとも true なら true
//     例: both(true, false) → false
// 戻り値には型注釈を付けてください。
// 判定式の結果を return の1行で返せます。
export function both(a: boolean, b: boolean): boolean {
  return a && b;
}

export function canAttend(age: number, consent: boolean): boolean {
  return both(age >= 13 && age <= 19, consent);
}

// 問17 3の倍数か5の倍数なら true
//     例: isMultipleOf3Or5(10) → true
// 戻り値には型注釈を付けてください。
// 判定式の結果を return の1行で返せます。
export function isMultipleOf3Or5(n: number): boolean {
  return n % 3 === 0 || n % 5 === 0;
}

export function earnsBonus(day: number, points: number): boolean {
  return (day === 0 || day === 6) && points > 0 && isMultipleOf3Or5(points) && points % 15 !== 0;
}

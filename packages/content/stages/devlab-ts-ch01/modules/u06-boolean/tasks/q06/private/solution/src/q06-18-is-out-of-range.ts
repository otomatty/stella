// 問18 value が min より小さいか、max より大きければ true
//     例: isOutOfRange(11, 1, 10) → true
// 戻り値には型注釈を付けてください。
// 判定式の結果を return の1行で返せます。
export function isOutOfRange(value: number, min: number, max: number): boolean {
  return value < min || value > max;
}

export function healthyReading(a: number, b: number, min: number, max: number): boolean {
  return (
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    Number.isFinite(min) &&
    Number.isFinite(max) &&
    min <= max &&
    !isOutOfRange((a + b) / 2, min, max) &&
    Math.abs(a - b) <= 5
  );
}

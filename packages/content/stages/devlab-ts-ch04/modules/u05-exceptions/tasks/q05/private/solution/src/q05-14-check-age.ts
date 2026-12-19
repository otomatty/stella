// 問14 0〜150 でなければ RangeError（throw new RangeError("…")）を投げる。問題なければ何も返さない
//     例: checkAge(200) → RangeError
// 引数と戻り値に型注釈を付けます。
export function checkAge(age: number): void {
  if (!Number.isFinite(age) || age < 0 || age > 150) {
    throw new RangeError("年齢は0〜150にしてください");
  }
}

export function readAge(text: string): number {
  if (text.trim() === "") {
    throw new TypeError("年齢が必要です");
  }
  const age = Number(text);
  if (!Number.isInteger(age)) {
    throw new TypeError("整数が必要です");
  }
  checkAge(age);
  return age;
}

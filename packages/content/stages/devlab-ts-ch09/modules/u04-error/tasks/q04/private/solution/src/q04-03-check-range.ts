// 問3 n が min 以上 max 以下ならそのまま返す。範囲の外なら RangeError(`${n} は ${min}〜${max} の範囲外です`) を投げる
//     例: checkRange(11, 1, 10) → RangeError("11 は 1〜10 の範囲外です") を投げる
// 引数と戻り値に型注釈を付けます。

export function checkRange(n: number, min: number, max: number): number {
  if (Number.isNaN(n) || n < min || n > max) {
    throw new RangeError(`${n} は ${min}〜${max} の範囲外です`);
  }
  return n;
}

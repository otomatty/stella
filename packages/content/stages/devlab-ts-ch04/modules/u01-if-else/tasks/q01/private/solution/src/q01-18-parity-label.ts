// 問18 偶数なら "偶数"、奇数なら "奇数"（三項演算子で書く）
//     例: parityLabel(7) → "奇数"
// 引数と戻り値に型注釈を付けます。
export function parityLabel(n: number): "偶数" | "奇数" {
  return n % 2 === 0 ? "偶数" : "奇数";
}

export function signCounts(ns: readonly number[]): { even: number; odd: number; zeros: number } {
  let even = 0;
  let odd = 0;
  let zeros = 0;
  for (const n of ns) {
    if (n === 0) {
      zeros++;
    } else if (parityLabel(n) === "偶数") {
      even++;
    } else {
      odd++;
    }
  }
  return { even, odd, zeros };
}

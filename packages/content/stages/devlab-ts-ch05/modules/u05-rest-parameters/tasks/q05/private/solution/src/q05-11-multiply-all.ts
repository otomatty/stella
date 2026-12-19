// 問11 すべての数を掛ける。引数がなければ 1
//     例: multiplyAll(2, 3, 4) → 24
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。

export function multiplyAll(...numbers: number[]): number {
  let result = 1;
  for (const n of numbers) {
    result *= n;
  }
  return result;
}

export function productWithin(max: number, ...factors: number[]): number {
  return Math.min(max, multiplyAll(...factors));
}

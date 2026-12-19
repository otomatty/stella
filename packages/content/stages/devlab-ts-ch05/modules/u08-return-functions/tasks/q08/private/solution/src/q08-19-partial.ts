// 問19 2つの数を受け取る関数 fn と a を受け取り、b だけを受け取って fn(a, b) を返す関数を返す
//     例: partial((a, b) => a - b, 10)(3) → 7
// 引数には型注釈を付け、戻り値の型は (x: number) => number のように書いてください。

export function partial(fn: (a: number, b: number) => number, a: number): (b: number) => number {
  return (b) => fn(a, b);
}

export function makeFold(
  fn: (total: number, value: number) => number,
  start: number,
): (...values: number[]) => number {
  let total = start;
  return (...values) => {
    for (const n of values) {
      total = partial(fn, total)(n);
    }
    return total;
  };
}

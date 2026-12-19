// 問題
// 1. 型 NumberFn を、「数値を1つ受け取って数値を返す関数」の型として定義して export してください
//    （type NumberFn = (x: number) => number）
//
// 2. compose(f, g) を書いてください
//    「x に f を当てはめ、その結果に g を当てはめる」関数（x => g(f(x))）を返す。引数も戻り値も NumberFn
//
// 3. pipe(...fns) を書いてください
//    渡された関数を前から順に当てはめる関数を返す。関数が1つもなければ、x をそのまま返す関数を返す
//    例: pipe((x) => x + 1, (x) => x * 10)(2) → 30
//
// 4. repeatFn(fn, times) を書いてください
//    fn を times 回当てはめる関数を返す
//    例: repeatFn((x) => x * 2, 3)(1) → 8

export type NumberFn = (x: number) => number;

export function compose(f: NumberFn, g: NumberFn): NumberFn {
  return (x) => g(f(x));
}

export function pipe(...fns: NumberFn[]): NumberFn {
  return (x) => {
    let value = x;
    for (const fn of fns) {
      value = fn(value);
    }
    return value;
  };
}

export function repeatFn(fn: NumberFn, times: number): NumberFn {
  return (x) => {
    let value = x;
    for (let i = 0; i < times; i++) {
      value = fn(value);
    }
    return value;
  };
}

export function makePipeline(
  first: NumberFn,
  second: NumberFn,
  times: number,
  ...after: NumberFn[]
): NumberFn {
  return pipe(repeatFn(compose(first, second), times), ...after);
}

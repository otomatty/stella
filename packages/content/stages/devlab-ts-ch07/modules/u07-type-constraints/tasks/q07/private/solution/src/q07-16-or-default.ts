// 問16 文字列か数値に限り、value が undefined なら fallback を返す
//     例: orDefault(undefined, 5) → 5
// 型変数を使い、unknown で型を置き換えないでください。

export function orDefault<T extends string | number>(value: T | undefined, fallback: T): T {
  return value ?? fallback;
}

export function fillMissing<T extends string | number>(
  values: readonly (T | undefined)[],
  fallback: T,
): { values: T[]; updated: number[] } {
  const updated: number[] = [];
  const out = values.map((x, i) => {
    if (x === undefined) {
      updated.push(i);
    }
    return orDefault<T>(x, fallback);
  });
  return { values: out, updated };
}

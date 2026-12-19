// 問6 Map に入っている数を返す
//     例: sizeOf(scores) → 2
// 引数と戻り値に型注釈を付けます。

export function sizeOf(scores: Map<string, number>): number {
  return scores.size;
}

export function sizeAfter(
  scores: ReadonlyMap<string, number>,
  name: string,
  value: number | undefined,
): number {
  const next = new Map(scores);
  if (value === undefined) {
    next.delete(name);
  } else {
    next.set(name, value);
  }
  return sizeOf(next);
}

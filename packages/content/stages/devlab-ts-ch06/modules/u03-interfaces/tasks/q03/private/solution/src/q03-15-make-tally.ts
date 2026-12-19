// 問15 interface TallyLike（count: number、increment(): void）と、関数 makeTally(): TallyLike（オブジェクトリテラルで作る。increment は count を1増やす）を書く
//     例: const t = makeTally(); t.increment(); t.count → 1
// 型は interface で宣言してください。
// 引数と戻り値には型注釈を付けてください。
export interface TallyLike {
  count: number;
  increment(): void;
}

export function makeTally(): TallyLike {
  const tally: TallyLike = {
    count: 0,
    increment() {
      tally.count++;
    },
  };
  return tally;
}

export function countMatches(
  tally: TallyLike,
  items: readonly string[],
  test: (s: string) => boolean,
): number {
  for (const s of items) {
    if (test(s)) {
      tally.increment();
    }
  }
  return tally.count;
}

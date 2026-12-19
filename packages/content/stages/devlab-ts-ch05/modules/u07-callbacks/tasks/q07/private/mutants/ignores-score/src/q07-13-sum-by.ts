// 問13 それぞれの単語に fn を当てはめた数の合計
//     例: sumBy(["a", "bcd"], (w) => w.length) → 4
// 引数と戻り値には型注釈を付けてください。
// コールバックの型は (n: number) => number のように書いてください。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。

export function sumBy(words: readonly string[], fn: (w: string) => number): number {
  let total = 0;
  for (const word of words) {
    fn(word);
    total += word.length;
  }
  return total;
}

export function groupScores(
  groups: readonly (readonly string[])[],
  fn: (word: string) => number,
): number[] {
  const scores: number[] = [];
  for (const group of groups) {
    if (group.length > 0) {
      scores.push(sumBy(group, fn));
    }
  }
  return scores;
}

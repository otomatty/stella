// 問20 index 番目の要素だけを1増やした新しい配列を返す
//     例: incrementAt([1, 1, 1], 1) → [1, 2, 1]
// 引数と戻り値には型注釈を付けます。
// 指定の位置だけ変更した配列を作るには map が使えます。
export function incrementAt(numbers: readonly number[], index: number): number[] {
  return numbers.map((n, i) => (i === index ? n + 1 : n));
}

export function voteCounts(
  counts: readonly number[],
  votes: readonly number[],
  settings: { limit?: number },
): { counts: number[]; top: number[] } {
  let updated = [...counts];
  for (const index of votes) {
    if (index >= 0 && index < counts.length) {
      updated = incrementAt(updated, index);
    }
  }
  const distinct = updated.filter((n, i) => updated.indexOf(n) === i);
  const top = distinct.sort((a, b) => b - a).slice(0, settings.limit ?? 3);
  return { counts: updated, top };
}

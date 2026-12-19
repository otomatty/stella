// 問17 先頭から n 個の要素の新しい配列を返す
//     例: take([1, 2, 3, 4], 2) → [1, 2]
// 引数と戻り値には型注釈を付けます。
// 配列の一部を取り出すには slice が使えます。
export function take(numbers: readonly number[], n: number): number[] {
  return numbers.slice(0, n);
}

export function topScores(scores: readonly number[], options: { limit?: number }): number[] {
  const keep = scores.filter((v, i) => v >= 0 && scores.indexOf(v) === i);
  return take(
    keep.sort((a, b) => b - a),
    options.limit ?? 3,
  );
}

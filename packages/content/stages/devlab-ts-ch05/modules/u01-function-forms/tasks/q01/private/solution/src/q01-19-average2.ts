// 問19 【アロー関数】2つの数の平均を返す
//     例: average2(3, 8) → 5.5
// 引数と戻り値には型注釈を付けてください。
// 用意されたアロー関数の形のまま、引数・型・中身を書き足してください。
// 中身が1つの式なら、(n: number): number => n * 2 のように { } と return を省略できます。

export const average2 = (a: number, b: number): number => (a + b) / 2;

export const pairResults = (pairs: readonly [number, number][]): string[] => {
  return pairs.map(([a, b]) => {
    const score = Math.round(average2(a, b));
    return `${score}点：${score >= 60 ? "合格" : "不合格"}`;
  });
};

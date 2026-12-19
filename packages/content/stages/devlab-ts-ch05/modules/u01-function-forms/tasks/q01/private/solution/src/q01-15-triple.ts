// 問15 【アロー関数】3倍にする
//     例: triple(4) → 12
// 引数と戻り値には型注釈を付けてください。
// 用意されたアロー関数の形のまま、引数・型・中身を書き足してください。
// 中身が1つの式なら、(n: number): number => n * 2 のように { } と return を省略できます。

export const triple = (n: number): number => n * 3;

export const tripleAll = (values: readonly (number | null)[]): number[] => {
  const result: number[] = [];
  for (const value of values) {
    if (value !== null) {
      result.push(triple(value));
    }
  }
  return result;
};

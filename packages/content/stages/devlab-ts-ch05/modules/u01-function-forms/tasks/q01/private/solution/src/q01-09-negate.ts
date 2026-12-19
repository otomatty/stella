// 問9 【関数式】符号を反転する
//     例: negate(3) → -3
// 引数と戻り値には型注釈を付けてください。
// 用意された関数式の形のまま、引数・型・中身を書き足してください。

export const negate = function (n: number): number {
  return -n;
};
export const cancelEntry = function (balance: number, change: number): number {
  return balance + negate(change);
};

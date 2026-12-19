// 問8 【関数式】半分にする
//     例: half(9) → 4.5
// 引数と戻り値には型注釈を付けてください。
// 用意された関数式の形のまま、引数・型・中身を書き足してください。

export const half = function (n: number): number {
  return n / 2;
};
export const splitBill = function (total: number): [number, number] {
  const each = half(total);
  return [Math.ceil(each), Math.floor(each)];
};

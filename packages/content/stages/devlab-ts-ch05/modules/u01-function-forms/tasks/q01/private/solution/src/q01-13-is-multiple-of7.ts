// 問13 【関数式】7の倍数なら true
//     例: isMultipleOf7(21) → true
// 引数と戻り値には型注釈を付けてください。
// 用意された関数式の形のまま、引数・型・中身を書き足してください。

export const isMultipleOf7 = function (n: number): boolean {
  return n % 7 === 0;
};

export const weekCounts = function (days: readonly number[]): number[] {
  return days.filter((day) => day > 0 && isMultipleOf7(day)).map((day) => day / 7);
};

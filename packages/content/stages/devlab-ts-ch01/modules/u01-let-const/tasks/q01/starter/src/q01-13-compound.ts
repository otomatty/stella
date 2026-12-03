// 問13 元金を年利 rate パーセントで years 年預けたときの金額を返す（毎年の利息を元金に足す。最後に1円未満を四捨五入）
// 入力: principal（元金。0 以上の number）、rate（年利。パーセントで、10 なら 10%）、years（預ける年数。0 以上の整数）
// 出力: years 年後の金額（number）。毎年、その時点の金額に rate パーセントの利息が付き、利息も元金に足して次の年に進む（複利）。最後に 1 円未満を四捨五入した整数を返す。途中の年では丸めない
// 例:
//   compound(10000, 10, 2) → 12100
//   compound(10000, 5, 3) → 11576（11576.25 を四捨五入）
//   compound(10000, 5, 0) → 10000（0 年なら元金のまま）
// 条件: 引数 principal は書き換えず、let で宣言した変数に写し、毎年その変数を更新する。
export function compound(principal: number, rate: number, years: number): number {
  // ここに書く
}

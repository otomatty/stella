// 問13 元金を年利 rate パーセントで years 年預けたときの金額を返す
// 次の関数を完成させる。
//
// compound
//   引数: principal（number）※ 元金（最初に預ける金額）。0円以上
//   引数: rate（number）※ 年利。10なら10%
//   引数: years（number）※ 預ける年数。0以上の整数
//   戻り値: number
//     預け終えたときの金額（1円未満の端数を四捨五入した整数）
//   条件:
//     - 毎年、その時点の金額に rate パーセントの利息を足す（複利）
//     - 途中の年では丸めず、端数も次の年に引き継ぐ
//     - 0年なら利息を足さず、元金だけを四捨五入する
//     - 元金が0円なら、何年預けても0円
//     - principal は書き換えず、let の変数に写して毎年更新する
//   例: compound(10000, 10, 2) → 12100
//   例: compound(1, 40, 2) → 2
//   （図は Web の問題ページにあります）
//
// 復習 問1、問8

export function compound(principal: number, rate: number, years: number): number {
  // ここに書く
}

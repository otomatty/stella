// 問12 3回の得点を補正して平均する
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// scoreMean
//   引数: a（number）※ 1回目の得点
//   引数: b（number）※ 2回目の得点
//   引数: c（number）※ 3回目の得点
//   戻り値: number
//     補正後の平均を整数に四捨五入した値
//   条件:
//     - 得点ごとに0未満は0、100を超える値は100に直す
//     - 0〜100の得点は小数もそのまま使う
//     - 補正後の合計を const の変数に入れてから3で割る
//   例: scoreMean(110, 0, 1) → 34
//   例: scoreMean(49.4, 49.4, 49.8) → 50
//
// 復習 問1、問6、問8、01章Q01問4、01章Q04問14

export function scoreMean(a: any, b: any, c: any): any {
  return Math.floor(a + b + c / 3);
}

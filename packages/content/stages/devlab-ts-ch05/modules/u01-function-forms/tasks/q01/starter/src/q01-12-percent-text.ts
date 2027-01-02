// 問12 進み具合を百分率で表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. percentText
//   引数: ratio（number）※ 0〜1の割合
//   戻り値: string
//     ratio × 100 を整数に四捨五入し、"%" を付けた文字列
//   条件: 関数式を const に代入する
//   例: percentText(0.5) → "50%"
//
// 2. progress
//   引数: done（number）※ 済んだ数
//   引数: total（number）※ 総数
//   戻り値: string
//     total が0以下 → "未設定"
//     total が正 → 制限した割合を percentText で表示した文字列
//   条件:
//     - 関数式を const に代入する
//     - 割合は done ÷ total。0未満なら 0、1を超えたら 1 にする
//   例: progress(2, 3) → "67%"
//   例: progress(10, 2) → "100%"
//
// 復習 問8、問10、問11、01章Q04問13、03章Q05問6

export const percentText = function () {};

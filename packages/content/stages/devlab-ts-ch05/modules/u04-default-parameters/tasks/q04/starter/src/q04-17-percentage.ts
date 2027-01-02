// 問17 進み具合をパーセントで表示する
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. percentage
//   引数: part（number）※ 全体のうちの量
//   引数: total（number）※ 全体の量。省略すると 100
//   戻り値: number
//     total が 0 以下 → Error を投げる（メッセージは自由）
//     それ以外 → part が total の何パーセントかを整数に四捨五入した値
//   条件: 省略時の値は total = 100 のように引数に書き、型注釈は付けない
//   例: percentage(25, 200) → 13
//
// 2. completionText
//   引数: done（number）※ 完了した量
//   引数: total（number）※ 全体の量。省略すると 100
//   引数: cap（boolean）※ 0〜100 に収めるか。省略すると true
//   戻り値: string
//     cap が true → 0〜100 に収めた整数に "%" を付けた文字列
//     cap が false → 元の整数に "%" を付けた文字列
//   条件:
//     - percentage で整数を求め、エラーはそのまま呼び出し元に伝える
//     - 省略時の値は引数に書く
//   例: completionText(4, 3) → "100%"
//   例: completionText(110, undefined, false) → "110%"
//
// 復習 問3、問7、問16、05章Q01問12、05章Q02問13、05章Q03問19

export function percentage() {}

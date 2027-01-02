// 問19 範囲内の数だけを配列に追加する
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. inRange
//   引数: n（number）
//   引数: min?（number）※ 下限。省略すると 0
//   引数: max?（number）※ 上限。省略すると 100
//   戻り値: boolean
//     n が min 以上で max 以下 → true
//     それ以外 → false
//   条件: 省略は ?? か === undefined で調べ、0 を指定した境界にはそのまま 0 を使う
//   例: inRange(150) → false
//
// 2. keepRange
//   引数: target（number[]）※ 追加先
//   引数: values（readonly number[]）※ 追加する数の候補
//   引数: min?（number）※ 下限。省略すると 0
//   引数: max?（number）※ 上限。省略すると 100
//   戻り値: number
//     省略時の値を補って min が max を超える → RangeError を投げる（メッセージは自由）
//     それ以外 → target に追加した件数。追加がなければ 0
//   条件:
//     - 省略された側だけ値を補う。境界が逆なら target を変えない
//     - inRange が true の値を入力順に target の末尾に足す
//     - values は変更しない
//   例: keepRange([], [-1, 0, 100, 101]) → 2
//
// 復習 問5、問13、問17、05章Q01問16、05章Q02問17

export function inRange() {}

// 問17 数値を選び、有限で重複しないものを足す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. pickNumbers
//   引数: values（readonly (string | number)[]）
//   戻り値: number[]
//     数値だけを入力順に並べた新しい配列
//   条件: 元の values は変えない。数値に見える文字列は除く
//   例: pickNumbers([1, "a", 2]) → [1, 2]
//
// 2. appendFinite
//   引数: target（number[]）※ 追加先の配列
//   引数: values（readonly (number | string)[]）
//   戻り値: number
//     追加した件数。追加がなければ 0
//   条件:
//     - pickNumbers で数値を選び、有限な数値だけを対象にする
//     - 0 と負の数も有限なら対象に含める
//     - まだない値を target の配列そのものの末尾に順に足す
//     - values は変えない
//   例:
//     const target = [1];
//     appendFinite(target, [NaN, 0, -3, -3]) → 2
//     target → [1, 0, -3]
//
// 復習 問2、問9、問13、04章Q06問10、05章Q01問16

export function pickNumbers() {}

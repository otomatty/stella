// 問16 先頭から、predicate が true のあいだの要素を集める（false が出たら止める）
//     例: takeWhile([1, 2, 5, 1], (n) => n < 3) → [1, 2]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
//
// 追加する関数も同じファイルから export します。
// takePrefix<T, U>(items: readonly T[], accept: (item: T) => boolean,
//   convert: (item: T) => U): { converted: U[]; rest: T[] }
// takeWhile で先頭の連続部分を選び、選んだ分だけ変換して rest に残りを元の順で入れます。
// 判定は最初の失敗を含む位置まで、変換は入力順にそれぞれ1回だけです。
// 例 takePrefix(["a","bb","","cc"],s=>s!=="",s=>s.length) → {converted:[1,2],rest:["","cc"]}
//
// 復習 問3、問12、問13、07章Q06問12、07章Q07問18

export function takeWhile() {}

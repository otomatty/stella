// 問8 配列の2つの位置の要素を入れ替える
// 次の関数を書く。引数に型注釈を付け、戻り値の型は void と明記する。
//
// swapInPlace
//   引数: items（string[]）
//   引数: i（number）※ 1つ目の位置（0から数える）
//   引数: j（number）※ 2つ目の位置（0から数える）
//   戻り値: void
//     i か j が範囲外 → Error を投げる（メッセージは自由）
//     両方が範囲内 → items の配列そのものを書き換え、2つの要素を入れ替える
//   条件:
//     - 範囲外なら items を変えない
//     - 同じ位置を指定したら items をそのままにする
//   例:
//     const items = ["a", "b", "c"];
//     swapInPlace(items, 0, 2);
//     items → ["c", "b", "a"]
//     swapInPlace(items, 0, 5) → Error を投げる
//     items → ["c", "b", "a"]
//
// 復習 問2、問5、02章Q05問16

export function swapInPlace() {}

// 問15 index 番目の要素を先頭に移した新しい配列を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// moveToFront
//   引数: items（readonly string[]）
//   引数: index（number）※ 移す要素の位置。0から数える
//   戻り値: string[]
//     index が範囲内 → その位置の1件を先頭に移した新しい配列
//     index が範囲外 → 元の配列と同じ中身の新しい配列
//   条件:
//     - filter で残りの要素を選び、スプレッド構文で先頭の要素とまとめる
//     - 元の配列を変えない
//     - 移した1件以外は順番と重複を保つ
//   例: moveToFront(["a", "b", "c"], 2) → ["c", "a", "b"]
//   例: moveToFront(["a", "b"], 5) → ["a", "b"]
//
// 復習 問2、問6、問13、02章Q04問10

export function moveToFront() {}

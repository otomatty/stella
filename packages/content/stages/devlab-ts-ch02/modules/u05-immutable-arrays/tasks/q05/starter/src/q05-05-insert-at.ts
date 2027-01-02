// 問5 index 番目に item を差し込んだ新しい配列を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// insertAt
//   引数: items（readonly string[]）
//   引数: index（number）※ 差し込む位置。0から数える
//   引数: item（string）※ 差し込む要素
//   戻り値: string[]
//     index の位置に item を差し込んだ新しい配列
//     index が0なら先頭、要素数と同じなら末尾に足す
//   条件:
//     - slice で分けた配列と item を、スプレッド構文でまとめる
//     - 元の配列を変えない
//   例: insertAt(["a", "c"], 1, "b") → ["a", "b", "c"]
//   例: insertAt(["a"], 1, "b") → ["a", "b"]
//   （図は Web の問題ページにあります）
//
// 復習 問2、問3、02章Q03問2

export function insertAt() {}

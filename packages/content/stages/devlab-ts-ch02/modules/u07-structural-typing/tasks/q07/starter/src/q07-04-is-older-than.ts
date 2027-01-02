// 問4 age が years より大きければ true
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Dog 型は定義済み。
//
// isOlderThan
//   引数: x（{ age: number }）
//   引数: years（number）※ 比べる年齢
//   戻り値: boolean
//     age が years より大きい → true
//     age が years 以下 → false（同じ年齢も含む）
//   条件: age さえあれば、Dog のようにほかの項目があっても受け取る
//   例: isOlderThan({ age: 5 }, 3) → true
//   例: isOlderThan({ age: 5 }, 5) → false
//
// 復習 問2、問3、02章Q01問6

export type Dog = { name: string; age: number; breed: string };

export function isOlderThan() {}

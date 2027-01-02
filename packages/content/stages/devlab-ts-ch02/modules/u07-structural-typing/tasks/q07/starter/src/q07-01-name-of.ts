// 問1 name を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Cat 型と Robot 型は定義済み。
//
// nameOf
//   引数: x（{ name: string }）
//   戻り値: string
//     x の name
//   条件: name さえあれば、Cat や Robot のようにほかの項目があっても受け取る
//   例: nameOf({ name: "ミケ" }) → "ミケ"
//   （図は Web の問題ページにあります）

export type Cat = { name: string; age: number; meow: string };

export type Robot = { name: string; version: number };

export function nameOf() {}

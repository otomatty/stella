// 問2 name の文字数を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Dog 型は定義済み。
//
// nameLength
//   引数: x（{ name: string }）
//   戻り値: number
//     name の文字数。空の文字列なら0
//   条件: name さえあれば、Dog のようにほかの項目があっても受け取る
//   例: nameLength({ name: "ポチ" }) → 2
//   例: nameLength({ name: "" }) → 0

export type Dog = { name: string; age: number; breed: string };

export function nameLength() {}

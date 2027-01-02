// 問11 年上の方の名前を選び、年齢差も求める
// 関数を2つ書く。どちらも export する。
// Cat 型と Dog 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. olderName
//   引数: a（{ name: string; age: number }）
//   引数: b（{ name: string; age: number }）
//   戻り値: string
//     b の方が年上 → b の名前
//     a の方が年上か、年齢が同じ → a の名前
//   条件: Cat と Dog はどちらを先に渡してもよい
//   例: olderName({ name: "ミケ", age: 3 }, { name: "ポチ", age: 5 }) → "ポチ"
//
// 2. senior
//   引数: a（{ name: string; age: number }）
//   引数: b（{ name: string; age: number }）
//   戻り値: { name: string; gap: number }
//     name → olderName で選んだ名前
//     gap → 年齢差の絶対値。年齢が同じなら0
//   例: senior({ name: "空", age: 2 }, { name: "月", age: 5 }) → { name: "月", gap: 3 }
//   例: senior({ name: "空", age: 2 }, { name: "月", age: 2 }) → { name: "空", gap: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問3、問4、問10、01章Q04問4、02章Q01問2

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function olderName() {}

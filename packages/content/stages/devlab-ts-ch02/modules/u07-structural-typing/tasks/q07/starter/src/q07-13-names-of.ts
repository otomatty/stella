// 問13 名前を取り出し、入力順や辞書順で並べる
// 関数を2つ書く。どちらも export する。
// Cat 型、Dog 型、Robot 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. namesOf
//   引数: items（readonly { name: string }[]）
//   戻り値: string[]
//     name を入力順に並べた配列。空の配列を渡されたら []
//   条件: Cat、Dog、Robot が混ざった配列も受け取る
//   例: namesOf([{ name: "ミケ" }, { name: "ポチ" }, { name: "R2" }]) → ["ミケ", "ポチ", "R2"]
//
// 2. alphabetical
//   引数: items（readonly { name: string }[]）
//   戻り値: string[]
//     残った名前を辞書順に並べた配列。名前がなければ []
//   条件:
//     - name だけの要素も、ほかの項目が付いた要素も受け取る
//     - 名前は namesOf で取り出す
//     - 名前の前後の空白を除き、空の文字列になった名前は外す
//     - 元の配列や要素を変えない
//   例: alphabetical([{ name: " b " }, { name: " " }, { name: "a" }]) → ["a", "b"]
//   例: alphabetical([]) → []
//
// 復習 問2、問10、問12、02章Q04問8、02章Q05問10

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export type Robot = { name: string; version: number };

export function namesOf() {}

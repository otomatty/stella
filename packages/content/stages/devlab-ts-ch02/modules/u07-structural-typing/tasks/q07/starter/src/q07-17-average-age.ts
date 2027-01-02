// 問17 平均年齢を求め、平均以上の名前と年齢を並べる
// 関数を2つ書く。どちらも export する。
// Cat 型と Dog 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. averageAge
//   引数: items（readonly { age: number }[]）
//   戻り値: number
//     age の平均。空の配列なら0
//   条件: Cat と Dog が混ざった配列も受け取る
//   例: averageAge([{ age: 3 }, { age: 5 }]) → 4
//   例: averageAge([]) → 0
//
// 2. atLeastAverage
//   引数: items（readonly { name: string; age: number }[]）
//   戻り値: [string, number][]
//     平均以上の [名前, 年齢] を元の順に並べた配列
//     平均と同じ年齢も含める。空の配列を渡されたら []
//   条件:
//     - 名前と年齢があれば、追加の項目が異なる要素が混ざってもよい
//     - 全体の平均は averageAge で求める
//   例:
//     items: [{ name: "A", age: 5 }, { name: "B", age: 2 }, { name: "C", age: 8 }]
//     結果: [["A", 5], ["C", 8]]
//   例: atLeastAverage([]) → []
//
// 復習 問4、問12、問13、02章Q04問14、02章Q06問17

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function averageAge() {}

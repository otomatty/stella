// 問17 age の平均を返す。空の配列なら 0
//     例: averageAge([ミケ, ポチ]) → 4
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// atLeastAverage(items: readonly { name: string; age: number }[]): [string, number][]
// 名前と年齢だけが共通の配列を受け取り、averageAge で全体の平均を求めます。
// 平均以上の人の [名前, 年齢] を元の順で返します。
// 例 atLeastAverage([{name:"A",age:5},{name:"B",age:2},{name:"C",age:8}]) → [["A",5],["C",8]]
//
// 復習 問4、問12、問13、02章Q04問14、02章Q06問17

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function averageAge() {}

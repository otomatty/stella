// 問11 age プロパティを持つものに限り、age がいちばん大きい要素を返す。空なら undefined
//     例: oldest([{ name: "a", age: 30 }, { name: "b", age: 41 }]) → { name: "b", age: 41 }
// 型変数を使い、unknown で型を置き換えないでください。
// 同じ年齢なら先に現れた人を選びます。
//
// 追加する関数も同じファイルから export します。
// oldestField<T extends { age: number }, K extends keyof T>(items: readonly T[], key: K,
//   min: number): T[K] | undefined
// min 歳以上の人から oldest で選び、指定した項目の値を返します。対象なしなら undefined です。
// 例　oldestField([{age:4,name:"A"},{age:4,name:"B"}],"name",4) → "A"
//
// 復習　問1、問4、問8、07章Q01問12、07章Q02問13、07章Q06問2

export function oldest() {}

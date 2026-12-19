// 問13 id プロパティを持つものに限り、id が一致する要素を返す。なければ undefined
//     例: findById([{ id: 1, name: "a" }], 1) → { id: 1, name: "a" }
// 型変数を使い、unknown で型を置き換えないでください。
//
// 追加する関数も同じファイルから export します。
// findMany<T extends { id: number }>(items: readonly T[], ids: readonly number[]): (T | undefined)[]
// findById は先頭の一致を選びます。これを使って、指定順に結果を返します。
// 重複した ID と見つからなかった位置も残します。
// 例　findMany([{id:1,name:"星"},{id:2,name:"月"},{id:1,name:"空"}],[2,3,1,1]) → [{id:2,name:"月"},
//   undefined,{id:1,name:"星"},{id:1,name:"星"}]
//
// 復習　問4、問6、問8、07章Q04問16、07章Q06問11

export function findById() {}

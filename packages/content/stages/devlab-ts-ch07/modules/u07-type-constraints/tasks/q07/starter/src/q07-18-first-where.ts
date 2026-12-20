// 問18 predicate が true の最初の要素。なければ undefined
//     例: firstWhere([1, 4, 6], (n) => n % 2 === 0) → 4
// 型変数を使い、unknown で型を置き換えないでください。
// 最初に条件を満たしたら、それ以降は判定しません。要素の値が undefined でも判定を呼びます。
//
// 追加する関数も同じファイルから export します。
// firstValue<T, K extends keyof T>(rows: readonly T[], key: K, accept: (value: T[K]) => boolean,
//   fallback: T[K]): T[K]
// firstWhere で指定列が判定を通る最初の行を探し、その列の値を返します。
// 該当する行自体がない場合だけ fallback を返します。
// 例 firstValue([{id:1,name:"星"},{id:2,name:"月"}],"name",x=>x==="月","なし") → "月"
//
// 復習 問8、問11、問15、07章Q02問7、07章Q04問16、07章Q06問11

export function firstWhere() {}

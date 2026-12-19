// 問17 User の形ならそれを、そうでなければ null を返す（型ガード関数を自分で書いて使う）
//     例: toUserOrNull("x") → null
// 定義済みの User 型を使い、型ガード関数の戻り値の型は value is User と書いてください。
//
// 追加する関数も同じファイルから export します。
// validUserNames(values: readonly unknown[], min = 18): string[]
// toUserOrNull で User と判定できた人から、年齢が下限以上の人だけの名前を順番に返します。名前の重複は保ちます。
// 例　validUserNames([null,{name:"A",age:18},{name:"A",age:50},{name:"B",age:"30"}]) → ["A","A"]
//
// 復習　問7、問11、問13、05章Q02問1、05章Q04問7、05章Q07問2

export type User = { name: string; age: number };

export function toUserOrNull() {}

// 問9 age を1増やした、新しい Named & Aged を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `olderByOne`
//
// 名前は同じで、`age` を1増やした新しいオブジェクトを返します。
//
// **条件**
//
// - `olderByOne` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 引数の型は `Named & Aged` と書く
//
// **例**
//
// ```ts
// olderByOne({ name: "山田", age: 30 })
// → { name: "山田", age: 31 }
// ```
//
// ## 2. `nextYear`
//
// 来年の年齢と、来年の時点で18歳以上かを示す `adult` を含むオブジェクトを返します。
//
// ```ts
// nextYear(person: Named & Aged): Named & Aged & { adult: boolean }
// ```
//
// | 来年の年齢 | `adult` |
// | --- | --- |
// | 18歳以上 | `true` |
// | 18歳未満 | `false` |
//
// - 入力は変えません。
//
// **条件**
//
// - `olderByOne` の結果に `adult` を足す
//
// **例**
//
// ```ts
// nextYear(Object.freeze({ name: "佐藤", age: 17 }))
// → { name: "佐藤", age: 18, adult: true }
// ```
//
// 復習 問1、問3、02章Q03問7、03章Q02問17

export type Named = { name: string };

export type Aged = { age: number };

export function olderByOne() {}

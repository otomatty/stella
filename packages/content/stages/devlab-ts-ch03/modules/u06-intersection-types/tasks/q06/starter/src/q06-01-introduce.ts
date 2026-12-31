// 問1 「山田（30）」を返す
//
// 名前のあとに、年齢を全角の `（` と `）` で囲んでつなぎ、文字列にして返します。
//
// **条件**
//
// - `introduce` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 引数の型は `Named & Aged` と書く
//
// **例**
//
// ```ts
// introduce({ name: "山田", age: 30 })
// → "山田（30）"
// ```

export type Named = { name: string };

export type Aged = { age: number };

export function introduce() {}

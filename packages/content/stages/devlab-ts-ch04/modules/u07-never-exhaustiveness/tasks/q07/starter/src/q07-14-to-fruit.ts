// 問14 文字列が Fruit のどれかなら、それを返す。違えば "果物ではありません: <text>" の Error を投げる
//     例: toFruit("apple") → "apple"
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// fruitList(values: readonly string[]): Fruit[]
// 前後の空白を取り英字を小文字に直して toFruit に渡し、失敗した項目だけを除きます。
// 元の順と重複は保ってください。
// 例　fruitList([" Apple ","x","banana","apple"]) → ["apple","banana","apple"]
//
// 復習　問2、問12、問13、04章Q03問1、04章Q05問17

export type Fruit = "apple" | "banana" | "cherry";

export function toFruit() {}

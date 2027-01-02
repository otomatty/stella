// 問14 文字列から果物の名前を読み取る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Fruit 型は定義済み。
//
// 1. toFruit
//   引数: text（string）
//   戻り値: Fruit
//     "apple"、"banana"、"cherry" のいずれか → text
//     それ以外 → "果物ではありません: <text>" の Error を投げる
//   条件: <text> には元の text を入れる
//   例: toFruit("grape") → Error "果物ではありません: grape" を投げる
//
// 2. fruitList
//   引数: values（readonly string[]）
//   戻り値: Fruit[]
//     読み取れた果物の配列。1件もなければ []
//   条件:
//     - 前後の空白を除き、英字を小文字にして toFruit に渡す
//     - toFruit が失敗した項目だけを除く
//     - 元の順と重複を保つ
//   例: fruitList([" Apple ", "x", "banana", "apple"]) → ["apple", "banana", "apple"]
//
// 復習 問2、問12、問13、04章Q03問1、04章Q05問17

export type Fruit = "apple" | "banana" | "cherry";

export function toFruit() {}

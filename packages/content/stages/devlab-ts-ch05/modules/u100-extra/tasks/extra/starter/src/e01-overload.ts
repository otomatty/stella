// 問題
// オーバーロードは、同じ名前の関数の型を複数並べて、引数の型ごとに戻り値の型を変える書き方。
// 書き方の例:
//   export function f(value: string): number;
//   export function f(value: number): string;
//   export function f(value: string | number): number | string { … }
//
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. convert
//   引数: value（string | number）
//   戻り値: number | string
//     value が文字列 → 数値に変えた値（型は number）
//     value が数値 → 文字列に変えた値（型は string）
//   条件: オーバーロードで書く
//   例: convert("42") → 42
//   例: convert(42) → "42"
//
// 2. pick
//   引数: items（readonly string[]）
//   引数: index?（number）
//   戻り値: string | undefined | string[]
//     index を渡した → その番号の要素。なければ undefined（型は string | undefined）
//     index を省略した → items をコピーした新しい配列（型は string[]）
//   条件: オーバーロードで書く
//   例: pick(["a", "b"], 1) → "b"
//   例: pick(["a", "b"]) → ["a", "b"]
//
// 3. pickNumber
//   引数: items（readonly string[]）
//   引数: index?（number）
//   戻り値: number | undefined
//     有限の数に変えられる最初の値。なければ undefined
//   条件:
//     - index を渡したら pick で取り出した1件だけ、省略したら pick でコピーした配列を先頭から調べる
//     - 空白だけの文字列は飛ばし、convert で数値に変える
//   例: pickNumber([" ", "x", "0", "7"]) → 0
//
// 復習 05章Q03問19、05章Q05問18、05章Q09問12

export function convert() {}

export function pick() {}

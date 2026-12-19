// 問1 apple は "赤"、banana は "黄"、cherry は "赤" を返す
//     例: fruitColor("banana") → "黄"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
// fruitColor は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Fruit = "apple" | "banana" | "cherry";

export function fruitColor() {}

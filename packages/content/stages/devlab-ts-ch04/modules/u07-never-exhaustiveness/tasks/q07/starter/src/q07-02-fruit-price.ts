// 問2 apple は 150、banana は 100、cherry は 500 を返す
//     例: fruitPrice("cherry") → 500
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
// fruitPrice は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習 問1、04章Q02問5

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Fruit = "apple" | "banana" | "cherry";

export function fruitPrice() {}

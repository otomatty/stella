// 問16 apple は "🍎"、banana は "🍌"、cherry は "🍒" を返す
//     例: fruitEmoji("cherry") → "🍒"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// fruitLabels(items: readonly unknown[]): string[]
// 文字列のみ前後の空白を除いて小文字に直します。Fruit に絞れる値は fruitEmoji に変え、ほかは「?」です。
// 位置を保ちます。
// 例 fruitLabels([" APPLE ",null,"cherry"]) → ["🍎","?","🍒"]
// fruitEmoji は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習 問10、問14、問15、04章Q02問6、04章Q05問14、04章Q06問1

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Fruit = "apple" | "banana" | "cherry";

export function fruitEmoji() {}

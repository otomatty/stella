// 問題
//
// 関数を3つ用意し、どれも同じファイルから export します。
// 先に型 `Color` と、色の名前と16進の値の対応を表す `COLOR_HEX` を書き直します。
//
// サバイバルTypeScriptでは、下のコードで使っている `enum` の代わりにユニオン型を使うことを勧めています。
//
// **`Color` と `COLOR_HEX` の条件**
//
// - `enum Color` を削除し、`Color` を `"red" | "green" | "blue"` のユニオン型にする
// - `COLOR_HEX` は、色の名前をキー、`"#ff0000"` などの16進の値を値にしたオブジェクトにする
// - `COLOR_HEX` に `as const` を付ける
//
// ## 1. `toHex`
//
// `color` で受け取った色の名前に対応する16進の値を返します。
//
// **条件**
//
// - 新しい `Color` と `COLOR_HEX` を使って書き直す
// - 呼び出す側は、色の名前を文字列のまま渡せるようにする
//
// **例**
//
// ```ts
// toHex("red")
// → "#ff0000"
// ```
//
// ## 2. `isColor`
//
// 受け取った文字列 `text` が、使える色の名前かどうかを返します。
//
// | `text` | 返す値 |
// | --- | --- |
// | `"red"`、`"green"`、`"blue"` のいずれか | `true` |
// | それ以外 | `false` |
//
// **条件**
//
// - 新しい `Color` と `COLOR_HEX` が表す色に合わせて書き直す
//
// ## 3. `palette`
//
// 受け取った文字列の配列から、色の16進の値の一覧か、最初に受け付けられなかった文字列の位置を返します。
//
// ```ts
// palette(
//   texts: readonly string[],
// ): { ok: true; colors: string[] } | { ok: false; index: number }
// ```
//
// | 場合 | 返す値 |
// | --- | --- |
// | すべての文字列を受け付ける | `ok: true` と、色の16進の値の配列を `colors` に入れたオブジェクト |
// | 受け付けられない文字列がある | `ok: false` と、最初に受け付けられなかった文字列の位置を `index` に入れたオブジェクト |
//
// 1. 先頭から順に、文字列の前後の空白を取り、小文字に直します。
// 2. 整えた名前を `isColor` で確かめます。受け付けられない名前があれば、その位置で止まります。先頭の位置は `0` です。
// 3. 受け付けた名前は `toHex` で16進の値に変えます。同じ値の2回目以降を除き、入力順に並べます。
//
// - 下の例の `" Red "` は、前後に半角スペースが1つずつあります。
// - 整えた名前は順に `"red"`、`"green"`、`"red"` です。
// - 2回目の `"red"` の値は配列に入れません。
//
// **例**
//
// ```ts
// palette([" Red ", "GREEN", "red"])
// → { ok: true, colors: ["#ff0000", "#00ff00"] }
// ```
//
// ## 説明すること
//
// 答えは、この下に `//` のコメントで書いてください。
//
// - `enum` には、どんな問題があるか
//
// 復習 03章Q02問2、03章Q05問12、03章Q07問17、03章Q08問20

export enum Color {
  Red = "red",
  Green = "green",
  Blue = "blue",
}

export const COLOR_HEX = {
  [Color.Red]: "#ff0000",
  [Color.Green]: "#00ff00",
  [Color.Blue]: "#0000ff",
};

export function toHex(color: Color): string {
  return COLOR_HEX[color];
}

export function isColor(text: string): boolean {
  return Object.values(Color).includes(text as Color);
}

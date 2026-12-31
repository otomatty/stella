// 問19 型 Contactを定義して export し、contactText を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Contact`
//
// メールと電話の連絡先を表す型を定義します。
//
// | 連絡方法 | `by` | ほかのプロパティ |
// | --- | --- | --- |
// | メール | `"email"` | メールアドレス `address: string` |
// | 電話 | `"phone"` | 電話番号 `number: string` |
//
// **条件**
//
// - `type` と `|` を使い、判別可能なユニオン型を定義する
//
// ## 2. `contactText`
//
// 連絡先を表示する文字列を返します。
//
// ```ts
// contactText(contact: Contact): string
// ```
//
// | `by` | 返す値 |
// | --- | --- |
// | `"email"` | `"メール: "` に `address` を続けた文字列 |
// | `"phone"` | `"電話: "` に `number` を続けた文字列 |
//
// - コロンの後ろに半角スペースを1つ入れます。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// contactText({ by: "email", address: "a@example.com" })
// → "メール: a@example.com"
// ```
//
// ```ts
// contactText({ by: "phone", number: "090-0000-0000" })
// → "電話: 090-0000-0000"
// ```
//
// ## 3. `primaryContact`
//
// 希望する連絡方法を優先して、連絡先を1件選んで表示します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// primaryContact(
//   contacts: readonly Contact[],
//   prefer: "email" | "phone",
// ): string | null
// ```
//
// 1. メールアドレスや電話番号の前後の空白を取り除きます。
// 2. 空の文字列になった連絡先を除きます。
// 3. 残った中から、`by` が `prefer` と同じ最初の連絡先を選びます。
// 4. 希望と同じものがなければ、残った中の先頭を選びます。
// 5. 連絡先が1件も残らなければ `null` を返します。
//
// - 選んだ連絡先は、空白を取り除いた値で `contactText` を使って表示します。
// - 受け取った配列や連絡先は変更しません。
//
// **例**
//
// ```ts
// primaryContact([
//   { by: "phone", number: "03" },
//   { by: "email", address: " x@y " },
//   { by: "email", address: "z" },
// ], "email")
// → "メール: x@y"
// ```
//
// 復習 問8、問16、問17、01章Q05問9、03章Q02問2、03章Q03問19

// ここに型 Contact と関数 contactText を書く

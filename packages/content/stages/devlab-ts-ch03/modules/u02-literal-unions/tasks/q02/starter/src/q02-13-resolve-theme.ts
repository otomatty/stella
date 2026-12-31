// 問13 型 Themeを定義して export し、resolveTheme を書く
//
// 型を1つ、関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Theme`
//
// 表示の設定を表す型です。値は `"light"`、`"dark"`、`"system"` のいずれかです。
//
// **条件**
//
// - `type` と `|` を使い、リテラル型のユニオンを定義する
//
// ## 2. `resolveTheme`
//
// 使う表示を `"light"` か `"dark"` で返します。
//
// ```ts
// resolveTheme(theme: Theme, osDark: boolean): "light" | "dark"
// ```
//
// | `theme` | OS の設定 `osDark` | 返す値 |
// | --- | --- | --- |
// | `"light"` | どちらでも | `"light"` |
// | `"dark"` | どちらでも | `"dark"` |
// | `"system"` | `true` | `"dark"` |
// | `"system"` | `false` | `"light"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// resolveTheme("system", true)
// → "dark"
// ```
//
// ## 3. `themeText`
//
// 文字列で受け取った表示の設定を、日本語にして返します。
//
// ```ts
// themeText(text: string, osDark: boolean): "ライト" | "ダーク" | "設定エラー"
// ```
//
// | 設定を読み取った結果 | 返す値 |
// | --- | --- |
// | `resolveTheme` が `"light"` を返す | `"ライト"` |
// | `resolveTheme` が `"dark"` を返す | `"ダーク"` |
// | 設定を読み取れない | `"設定エラー"` |
//
// 1. 文字列の前後の空白を取り除きます。
// 2. 小文字にします。
// 3. `"light"`、`"dark"`、`"system"` のどれかなら、`resolveTheme` で使う表示を決めます。
//
// **例**
//
// ```ts
// themeText(" System ", true)
// → "ダーク"
// ```
//
// 復習 問2、問10、問12、01章Q07問14、03章Q01問17

// ここに型 Theme と関数 resolveTheme を書く

// 問7 定数 FLAGS を { beta: true, debug: false } として宣言する
//
// 定数に加えて関数を1つ作り、同じファイルから `export` します。
//
// `enabled` は、`key` で指定した機能が有効かを返します。
//
// ```ts
// enabled(key: "beta" | "debug", override: boolean | undefined): boolean
// ```
//
// | `override` | 返す値 |
// | --- | --- |
// | `true` または `false` | その値 |
// | `undefined` | `FLAGS` の `key` に対応する値 |
//
// **条件**
//
// - 定数の宣言に `as const` を付ける
//
// **例**
//
// ```ts
// enabled("beta", undefined)
// → true
// ```
//
// 復習 問4、問6、02章Q02問20

// ここに FLAGS を宣言する

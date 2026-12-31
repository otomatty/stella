// 問4 定数 HTTP_STATUS を { ok: 200, notFound: 404 } として宣言する
//
// 定数に加えて関数を1つ作り、同じファイルから `export` します。
//
// `statusCode` は、見つかったかどうかを表す番号を返します。
//
// ```ts
// statusCode(found: boolean): 200 | 404
// ```
//
// | `found` | 返す値 |
// | --- | --- |
// | 見つかった（`true`） | `HTTP_STATUS.ok` |
// | 見つからなかった（`false`） | `HTTP_STATUS.notFound` |
//
// **条件**
//
// - 定数の宣言に `as const` を付ける
//
// **例**
//
// ```ts
// statusCode(true)
// → 200
// ```
//
// 復習 問2、問3、03章Q04問16

// ここに HTTP_STATUS を宣言する

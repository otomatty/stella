// 問15 【アサーション】string | undefined を受け取り、undefined なら "値がありません" の Error を投げる。
// 戻り値の型は asserts value is string
//
// 入力: value（string | undefined）
// 出力: 戻り値はなし。value が文字列なら何もしない。undefined なら Error "値がありません" を投げる
// 例:
//   assertDefined("a") → 何も起きない
//   assertDefined(undefined) → Error "値がありません" を投げる
// 条件:
//   - 戻り値の型はアサーション（asserts value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない
//
// 追加する関数も同じファイルから export します。
// requireNames(names: readonly (string | undefined)[], separator?: string): string
// 各要素で assertDefined を使い、空文字も残したまま、指定された区切り（省略なら半角カンマ）でつなぎます。
// 例 requireNames(["A","","B"]) → "A,,B"
//
// 復習 問6、問11、問14、05章Q03問1、05章Q04問8

export function assertDefined() {}

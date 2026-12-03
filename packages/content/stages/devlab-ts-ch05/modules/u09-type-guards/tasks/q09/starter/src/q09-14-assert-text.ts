// 問14 【アサーション】文字列でなければ "文字列ではありません" の Error を投げる。戻り値の型は asserts value is string
//
// 入力: value（unknown）
// 出力: 戻り値はなし。value が文字列なら何もしない。文字列でなければ Error "文字列ではありません" を投げる
// 例:
//   assertText("a") → 何も起きない
//   assertText(1) → Error "文字列ではありません" を投げる
// 条件:
//   - 戻り値の型はアサーション（asserts value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない

export function assertText() {}

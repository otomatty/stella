// 問14 【アサーション】文字列でなければ "文字列ではありません" の Error を投げる。
// 戻り値の型は asserts value is string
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
//
// 追加する関数も同じファイルから export します。
// appendText(target: string[], value: unknown): void
// assertText を呼んでから文字列の前後の空白を取り、空でなければ target に追加します。
// 失敗時は元の Error を投げ、配列を変えません。
//
// 復習　問1、問7、問11、04章Q05問13、05章Q02問1

export function assertText() {}

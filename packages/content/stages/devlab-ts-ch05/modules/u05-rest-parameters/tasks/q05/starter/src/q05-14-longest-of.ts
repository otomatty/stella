// 問14 いちばん長い文字列を返す。同じ長さなら先の方。引数がなければ空の文字列
//     例: longestOf("a", "abc", "ab") → "abc"
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。
//
// 追加する関数も同じファイルから export します。
// longestPreview(max = 5, ...words: string[]): string
// 先頭の max はデフォルト引数にしてください。undefined を渡すと上限は5文字になります。
// 前後の空白を取り longestOf で最長の語を選びます。同じ長さは先頭です。
// 上限を超えたら先頭 max 文字に … を加えます。max は0以上の整数です。
// 例　longestPreview(2," a ","bee","cat") → "be…"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問2、問3、問12、05章Q01問17、05章Q04問15

export function longestOf() {}

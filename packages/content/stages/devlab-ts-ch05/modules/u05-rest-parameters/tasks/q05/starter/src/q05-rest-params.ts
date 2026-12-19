// 問題
// いくつでも引数を受け取れる関数（残余引数。...numbers: number[] のように書く）を書いてください。
// 引数と戻り値には型注釈を付けること。
//
// 1. sumAll(...numbers)
//    すべての合計を返す。引数がなければ 0
//
// 2. maxOf(first, ...rest)
//    最大値を返す。引数が1つもない呼び出しは型エラーにしたいので、1つ目は普通の引数にする
//
// 3. joinPath(...parts)
//    パスの部品を「/」でつなぐ。部品の前後の「/」は取り除き、空になった部品は飛ばす
//    例: joinPath("a/", "/b", "", "c") → "a/b/c"
//
// 4. tagged(tag, ...items)
//    "[tag] a, b, c" の形にする。items がなければ "[tag]"
//
// 追加する関数も同じファイルから export します。
// fileStats(root: string, ...files: { name: string; bytes: number }[]): string
// 0バイト以上のファイルだけを使い、sumAll と maxOf にサイズを展開して合計と最大を求めます。
// 最大の先頭のファイルを joinPath で root につなぎ、tagged で合計、パスの順に表示します。
// 有効なファイルがなければ "[空]" です。
// 例　fileStats("/a/",{name:"x",bytes:2},{name:"/y",bytes:4},{name:"z",bytes:4}) → "[集計] 10 B, a/y"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問1、問10、問18、05章Q01問10、05章Q02問13、05章Q03問14、05章Q04問8

export function sumAll() {}

export function maxOf() {}

export function joinPath() {}

export function tagged() {}

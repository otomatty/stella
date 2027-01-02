// 問11 キーと値の組を読み取り、ページ番号を取り出す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. parseQuery
//   引数: text（string）※ "a=1&b=2" のように組を並べた文字列
//   戻り値: { [key: string]: string }
//     text が空文字 → {}
//     それ以外 → 各キーと値を入れたオブジェクト
//   条件:
//     - split で "&" ごとに分ける
//     - 最初の "=" の前をキー、後ろを値にする
//     - "=" がなければその部分全体をキーにし、値は "" にする
//     - 同じキーは最後の値を残す
//     - "__proto__" も通常のキーとして扱う
//   例: parseQuery("a=1&b&x=y=z") → { a: "1", b: "", x: "y=z" }
//
// 2. pageOf
//   引数: text（string）
//   戻り値: number
//     page がない → 1
//     page が半角数字1文字以上で、値が 1〜100 → 変換した数値
//     それ以外 → RangeError を投げる（メッセージは自由）
//   条件: page は parseQuery の結果から取り出す
//   例: pageOf("page=3&page=02") → 2
//   例: pageOf("page=") → RangeError を投げる
//
// 復習 問1、問2、問8、02章Q08問20、04章Q05問3

export function parseQuery() {}

// 問10 例外の値を行番号付きのメッセージにまとめる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. messageOf
//   引数: error（unknown）※ catch で受け取った値
//   戻り値: string
//     Error の仲間（TypeError など） → message
//     それ以外 → String(error)
//   条件: instanceof Error で確かめる
//   例: messageOf(new Error("失敗")) → "失敗"
//   例: messageOf({ message: "型" }) → "[object Object]"
//
// 2. errorLines
//   引数: errors（readonly unknown[]）
//   戻り値: string[]
//     元の位置を1から数えた番号と文を半角スペースでつないだ行の配列
//     残る行がなければ []
//   条件: messageOf で文字列にし、空文字を除いて入力順に並べる
//   例: errorLines([new Error("停止"), "", 0]) → ["1 停止", "3 0"]
//
// 復習 問1、問4、03章Q04問9、03章Q05問14

export function messageOf() {}

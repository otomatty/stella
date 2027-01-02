// 問18 タイトルとサイト名をつないで表示する
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. pageTitle
//   引数: title（string）
//   引数: site（string）※ サイト名。省略すると "Agora"
//   戻り値: string
//     title と site を " | " でつないだ "設定 | Agora" の形
//   条件: 省略時の値は site = "Agora" のように引数に書き、型注釈は付けない
//   例: pageTitle("設定") → "設定 | Agora"
//
// 2. shortTitle
//   引数: title（string）
//   引数: max（number）※ タイトルに残す文字数。省略すると 10
//   引数: site（string）※ サイト名。省略すると "Agora"
//   戻り値: string
//     整えたタイトルと site を pageTitle に渡した結果
//   条件:
//     - タイトルの前後の空白を除く。空になったら "無題" を使う
//     - max 文字を超える場合だけ先頭の max 文字に "…" を付ける
//     - site に空文字を渡したらそのまま使う
//     - 省略時の値は引数に書く
//   例: shortTitle(" abcde ", 3) → "abc… | Agora"
//   例: shortTitle("ABC", 3, "") → "ABC | "
//
// 復習 問1、問6、問15、05章Q01問17、05章Q03問6

export function pageTitle() {}

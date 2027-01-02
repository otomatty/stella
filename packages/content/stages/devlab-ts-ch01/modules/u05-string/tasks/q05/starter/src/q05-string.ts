// 問題
// 関数を4つ書く。すべて export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. slugify
//   引数: title（string）※ 見出し
//   戻り値: string
//     見出しをURLに使える形に整えた文字列
//   条件:
//     - 前後の空白を除き、英字を小文字にする
//     - 文字の間の空白は、いくつ続いていてもハイフン1つにする
//   補足:
//     - trim、toLowerCase、replace が使える
//     - 空白の並びは正規表現 /\s+/g で表せる
//   例: slugify("  Hello TypeScript   World ") → "hello-typescript-world"
//   例: slugify("   ") → ""
//
// 2. truncate
//   引数: text（string）
//   引数: max（number）※ 文字数の上限（整数）
//   戻り値: string
//     max が1未満 → Error を投げる（メッセージは自由）
//     max が1以上で、text が max 文字以下 → text をそのまま返す
//     それ以外 → 末尾の "…" を含めてちょうど max 文字に縮める
//   例: truncate("TypeScript入門", 6) → "TypeS…"
//   例: truncate("短い文", 3) → "短い文"
//   （図は Web の問題ページにあります）
//
// 3. maskEmail
//   引数: email（string）※ メールアドレス
//   戻り値: string
//     "@" がないか、最初の "@" より前が空 → Error を投げる（メッセージは自由）
//     それ以外 → 最初の "@" より前を先頭1文字と "***" に置き換えた文字列
//   補足: indexOf と slice が使える
//   例: maskEmail("taro@example.com") → "t***@example.com"
//   例: maskEmail("@example.com") → Error を投げる
//
// 4. publicContact
//   引数: title（string）※ 見出し
//   引数: email（string）※ メールアドレス
//   引数: max（number）※ 見出しの文字数の上限（整数）
//   戻り値: string
//     slugify で見出しが空になる → Error を投げる（メッセージは自由）
//     truncate や maskEmail が Error を投げる → 同じ Error を投げる
//     それ以外 → "hell… / a***@x" の形
//   条件:
//     - slugify で整えた見出しを truncate で max 文字以内に収める
//     - 見出しと maskEmail の結果を " / " でつなぐ
//   例: publicContact(" Hello   TS ", "a@x", 5) → "hell… / a***@x"
//   例: publicContact(" ", "a@x", 4) → Error を投げる
//
// 復習 問9、問10、問11、問16、01章Q02問13、01章Q04問8

export function slugify() {}

export function truncate() {}

export function maskEmail() {}

// 問20 大文字と小文字を区別せず、文字列やドメインを比べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. sameIgnoringCase
//   引数: a（string）
//   引数: b（string）
//   戻り値: boolean
//     大文字と小文字の違いを除いて同じ → true
//     それ以外 → false
//   補足: toLowerCase が使える
//   例: sameIgnoringCase("Agora", "AGORA") → true
//   例: sameIgnoringCase("Agora", "Agola") → false
//
// 2. emailForDomain
//   引数: address（string）※ メールアドレス
//   引数: domain（string）※ 比べるドメイン
//   戻り値: string | undefined
//     "@" がない、または2つ以上ある → undefined
//     "@" の左右どちらかが空 → undefined
//     "@" より後ろと domain が一致しない → undefined
//     それ以外 → 先頭の1文字、"***@"、小文字のドメインをつないだ文字列
//   条件:
//     - address と domain の前後の空白を除いて扱う
//     - ドメインが一致するかは sameIgnoringCase で調べる
//     - 先頭の1文字は元の大文字・小文字のまま残す
//   例: emailForDomain(" Aya@LAB.JP ", "lab.jp") → "A***@lab.jp"
//   例: emailForDomain("x@y@lab.jp", "lab.jp") → undefined
//
// 復習 問11、問16、問19、01章Q02問13、01章Q03問16

export function sameIgnoringCase() {}

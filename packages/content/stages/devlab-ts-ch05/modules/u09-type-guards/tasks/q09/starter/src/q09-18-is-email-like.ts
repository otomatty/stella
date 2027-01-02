// 問18 文字列かどうかと、メールアドレスの候補かを分けて調べる
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. isText
//   引数: value（unknown）
//   戻り値: value is string
//     文字列（空文字も含む） → true
//     それ以外 → false
//   条件: any は使わない
//   例: isText("") → true
//
// 2. isEmailLike
//   引数: value（unknown）
//   戻り値: boolean
//     文字列で @ を含む → true
//     それ以外 → false
//   条件:
//     - 文字列かどうかは isText で調べる
//     - any は使わない
//   補足: 形式の一部分だけを調べる。false の側にも文字列が残る
//   例: isEmailLike("@") → true
//   例: isEmailLike("example.com") → false
//
// 3. addresses
//   引数: values（readonly unknown[]）
//   戻り値: string[]
//     候補を最初に出た順に並べた配列。候補がなければ []
//   条件:
//     - 文字列かつ @ を含む値を選び、前後の空白を除く
//     - 空白を除いた後で重複を取り除く
//     - 元の配列は変更しない。any は使わない
//   例: addresses([" a@b ", 1, "a@b", "abc"]) → ["a@b"]
//
// 復習 問11、問14、問17、05章Q01問17、05章Q05問20、05章Q07問2

export function isEmailLike() {}

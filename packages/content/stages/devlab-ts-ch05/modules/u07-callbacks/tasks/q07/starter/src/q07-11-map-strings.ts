// 問11 文字列を変換し、区切りを入れてつなぐ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. mapStrings
//   引数: items（readonly string[]）
//   引数: fn（(s: string) => string）※ 先頭から順に、各要素を1回ずつ変換する
//   戻り値: string[]
//     fn の結果を呼んだ順に並べた新しい配列
//   条件:
//     - function で宣言し、for か for-of の中で fn を呼ぶ
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: mapStrings(["a"], (s) => s.toUpperCase()) → ["A"]
//
// 2. formatWords
//   引数: words（readonly string[]）
//   引数: fn（(word: string) => string）※ 空文字も含め、各要素を入力順に1回ずつ変換する
//   引数: separator（string）※ 区切り。空文字なら区切りを入れない
//   戻り値: string
//     変換後の空文字を除き、残りを separator でつないだ文字列
//   条件: 変換には mapStrings を使う
//   例: formatWords([" a ", " ", "b"], (s) => s.trim(), "/") → "a/b"
//
// 復習 問1、問2、問3、05章Q01問17、05章Q04問8

export function mapStrings() {}

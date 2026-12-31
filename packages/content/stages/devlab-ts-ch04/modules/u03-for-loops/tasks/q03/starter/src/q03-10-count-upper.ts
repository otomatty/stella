// 問10 英大文字を数え、英大文字が多い単語を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. countUpper
//   引数: text（string）
//   戻り値: number
//     英大文字（A〜Z）の数。なければ 0
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: countUpper("TypeScript") → 2
//
// 2. loudWords
//   引数: words（readonly string[]）
//   戻り値: string[]
//     英大文字が2つ以上ある単語の配列。該当する単語がなければ []
//   条件:
//     - 英大文字の数は countUpper で求める
//     - 選んだ単語は前後の空白だけを除き、元の順に並べる
//   例: loudWords([" Hi ", " STELLA ", "A1B", "あ"]) → ["STELLA", "A1B"]
//
// 復習 問2、問8、01章Q05問9、04章Q02問16

export function countUpper() {}

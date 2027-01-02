// 問16 母音の数を数え、どちらの文字列に多いか比べる
// 関数を2つ書く。1つ目は雛形を完成させる。
// 2つ目は function で宣言して追加する。引数と戻り値に型注釈を付けて export する。
//
// 1. countVowels
//   引数: text（string）※ 英小文字の文字列。空でもよい
//   戻り値: number
//     text に母音（a, e, i, o, u）がある → 母音の個数
//     母音がない → 0（text が空でも0）
//   条件:
//     - 文字を1つずつ見て、母音のときだけ数える
//     - 同じ母音も出てくるたびに数える
//     - 個数を let の変数に入れる
//   例: countVowels("education") → 5
//   例: countVowels("rhythm") → 0
//
// 2. moreVowels
//   引数: a（string）※ 英小文字の文字列。空でもよい
//   引数: b（string）※ 英小文字の文字列。空でもよい
//   戻り値: string
//     a の方が母音が多い → a
//     b の方が母音が多い → b
//     母音の個数が同じ → "同数"（どちらも0個の場合を含む）
//   条件: 両方の母音の個数を countVowels で求める
//   例: moreVowels("air", "sky") → "air"
//   例: moreVowels("", "x") → "同数"
//
// 復習 問9、問10、問14

export function countVowels(text: string): number {
  // ここに書く
}

// 問15 単語に付けた数値で並べ替える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sortByKey
//   引数: words（readonly string[]）
//   引数: key（(w: string) => number）※ sort で比較する単語の値を求める
//   戻り値: string[]
//     key の値が小さい順に並べた新しい配列。同じ値なら入力順。空なら []
//   条件:
//     - sort の比較関数の中で key を直接呼ぶ
//     - [...words].sort を使ってよい。元の配列は変えない
//   例: sortByKey(["ccc", "a", "bb"], (w) => w.length) → ["a", "bb", "ccc"]
//
// 2. ranked
//   引数: words（readonly string[]）
//   引数: key（(word: string) => number）※ 単語の値を求める
//   引数: limit?（number）※ 残す件数。0以上の整数。省略すると全件
//   戻り値: string[]
//     key の値が大きい順に並べた先頭から limit 件。同じ値なら入力順
//     limit が 0 なら []
//   条件: 並べ替えには sortByKey を使う
//   例: ranked(["a", "bb", "cc", "d"], (s) => s.length, 2) → ["bb", "cc"]
//
// 復習 問11、問13、問14、02章Q05問8、05章Q03問6

export function sortByKey() {}

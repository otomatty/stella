// 問13 単語ごとの値を合計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sumBy
//   引数: words（readonly string[]）
//   引数: fn（(w: string) => number）※ 同じ単語でも、出るたびに入力順に1回呼ぶ
//   戻り値: number
//     fn が返した数の合計。空の配列なら 0
//   条件:
//     - function で宣言し、for か for-of の中で fn を呼ぶ
//     - 文字数と関係のない数や負の数もそのまま足す
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: sumBy(["a", "bcd"], (w) => w.length) → 4
//
// 2. groupScores
//   引数: groups（readonly (readonly string[])[]）※ 単語の配列を並べたもの
//   引数: fn（(word: string) => number）※ 各グループの各単語に入力順で1回使う
//   戻り値: number[]
//     空でないグループの合計を入力順に並べた配列。該当なしなら []
//   条件:
//     - グループごとの合計には sumBy を使う
//     - 空のグループだけを除く。単語があれば合計が 0 でも残す
//   例: groupScores([["a", "b"], [], ["b"]], (w) => w === "a" ? 1 : -1) → [0, -1]
//
// 復習 問4、問10、問11、05章Q05問1

export function sumBy() {}

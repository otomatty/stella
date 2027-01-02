// 問14 最も高い値が付いた単語を選ぶ
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// maxBy
//   引数: words（readonly string[]）
//   引数: fn（(w: string) => number）※ 先頭から順に、各要素の値を1回ずつ求める
//   戻り値: string | undefined
//     単語がある → fn の値が最大の単語。同じ値なら先に出た方
//     単語がない → undefined
//   条件:
//     - function で宣言し、for か for-of の中で fn を呼ぶ
//     - 全部が負の値でも最大のものを選ぶ。全部が -Infinity なら先頭
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: maxBy(["long", "b", "a"], (w) => -w.length) → "b"
//
// 復習 問7、問10、問13、05章Q05問14

export function maxBy() {}

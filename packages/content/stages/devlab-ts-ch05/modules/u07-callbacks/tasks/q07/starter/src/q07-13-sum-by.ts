// 問13 それぞれの単語に fn を当てはめた数の合計
//     例: sumBy(["a", "bcd"], (w) => w.length) → 4
// 引数と戻り値には型注釈を付けてください。
// sumBy の引数は words: readonly string[], fn: (w: string) => number です。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。
// 各出現について入力順に fn を1回ずつ呼びます。戻り値は文字数と関係のない数や負の数にもなります。
//
// 追加する関数も同じファイルから export します。
// groupScores(groups: readonly (readonly string[])[], fn: (word: string) => number): number[]
// 空のグループを除き、グループ単位で sumBy の合計を入力順に返します。
// 合計が0でもグループに単語があれば残し、各単語に fn を入力順で1回ずつ適用します。
// 例 groupScores([["a","b"],[],["b"]],w=>w==="a"?1:-1) → [0,-1]
// sumBy は function で宣言し、for または for-of の中で渡された関数を呼びます。
//
// 復習 問4、問10、問11、05章Q05問1

export function sumBy() {}

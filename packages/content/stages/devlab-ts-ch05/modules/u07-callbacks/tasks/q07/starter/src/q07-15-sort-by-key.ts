// 問15 key の値の小さい順に並べた新しい配列を返す（同じなら元の順）。[...words].sort を使ってよい
//     例: sortByKey(["ccc", "a", "bb"], (w) => w.length) → ["a", "bb", "ccc"]
// 引数と戻り値には型注釈を付けてください。
// sortByKey の引数は words: readonly string[], key: (w: string) => number です。
// sort の比較関数の中で key を直接呼んでください。
//
// 追加する関数も同じファイルから export します。
// ranked(words: readonly string[], key: (word: string) => number, limit?: number): string[]
// sortByKey を使って評価の高い順に並べ、同点は元の順にします。件数指定は0以上の整数で、省略なら全件です。
// 例　ranked(["a","bb","cc","d"],s=>s.length,2) → ["bb","cc"]
//
// 復習　問11、問13、問14、02章Q05問8、05章Q03問6

export function sortByKey() {}

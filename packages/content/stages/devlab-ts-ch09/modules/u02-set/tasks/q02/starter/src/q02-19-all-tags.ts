// 問19 投稿のタグを、重複なく出てきた順に並べた配列を返す
//     例: allTags([{ tags: ["ts", "js"] }, { tags: ["js", "css"] }]) → ["ts", "js", "css"]
// 引数と戻り値に型注釈を付けます。
// 重複や要素の有無を調べるために Set を使います。
// 引数の配列は変更しません。
// Set の要素をスプレッド構文で配列にします。
//
// 追加する関数も同じファイルから export します。
// tagRanking(posts: { tags: string[] }[], min: number): [string, number][]
// 各タグを含む投稿数を数え、min 件以上のタグを件数の降順に返します。同じ投稿内の重複は1回だけ数え、
// 同数なら allTags の順にします。
// 例 tagRanking([{tags:["b","a","b"]},{tags:["a","c"]},{tags:["b"]}],2) → [["b",2],["a",2]]
// allTags は function で宣言し、関数内で new Set を使います。
//
// 復習 問16、問17、問18、09章Q01問11

export function allTags() {}

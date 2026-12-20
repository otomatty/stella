// 問15 { manager: { name } | null } の manager の name を返す。manager が null なら「未定」
//     例: managerName({ manager: null }) → "未定"
// 引数と戻り値に型注釈を付ける。
// ?. と ?? で、値がない場合を扱う。
//
// 追加する関数も同じファイルから export します。
// managerList(teams: readonly { manager: { name: string } | null }[]): string
// 担当者が未定のチームだけ除き、managerName を使って名前を順に「、」でつなぎます。実名が「未定」でも除きません。
// 例 managerList([{manager:null},{manager:{name:"未定"}},{manager:{name:"空"}}]) → "未定、空"
//
// 復習 問7、問11、問14、02章Q02問19、02章Q04問11

export function managerName() {}

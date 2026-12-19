// 問19 { id, label? } の label を返す。なければ「#id」
//     例: labelOf({ id: 7 }) → "#7"
// 引数と戻り値には型注釈を付けます。
// 値が省略されている場合は、?? で補えます。
//
// 追加する関数も同じファイルから export します。
// renameItem(item: { readonly id: number; label?: string }, change: { label?: string }): { readonly
//   id: number; label?: string }
// 指定がなければ元の項目を新しいオブジェクトに写します。指定があれば前後の空白を除いた値に更新し、
// 空なら label 自体を省略します。
// 例　renameItem({id:1,label:"旧"},{label:" 新 "}) → {id:1,label:"新"}
//
// 復習　問3、問16、問18、01章Q05問9、02章Q01問5

export function labelOf() {}

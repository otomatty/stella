// 問11 型 Tag を、TAGS の要素の型として作る（as const がないので string になる）
// 定義済みの定数は書き換えません。
// 配列の要素の型は、型を手で書き写さず (typeof 配列)[number] で取り出します。
//
// 追加する関数も同じファイルから export します。
// allTags(...added: Tag[]): Tag[]
// TAGS のコピーの末尾に新しいタグを順に追加します。前後の空白を除き、空文字と重複は飛ばします。
// 例　allTags(" new "," hot ","hot","") → ["new","sale","hot"]
//
// 復習　問5、問6、問7、03章Q07問1、06章Q01問20

export const TAGS = ["new", "sale"];

// ここに型 Tag を書く

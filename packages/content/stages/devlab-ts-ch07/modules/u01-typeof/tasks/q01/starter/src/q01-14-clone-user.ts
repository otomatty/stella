// 問14 DEFAULT_USER のコピーを返す関数 cloneUser() を書く。戻り値の型は typeof DEFAULT_USER
//     例: cloneUser() → { name: "ゲスト", age: 0, admin: false }（DEFAULT_USER とは別のオブジェクト）
// 定義済みの定数は書き換えません。
// 戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// guests(names: readonly string[]): (typeof DEFAULT_USER)[]
// 空白を除いて空でない名前ごとに cloneUser で別のコピーを作り、name のみを変えた一覧を返します。
// 元の関数は function で宣言し、指定された値から typeof を使って直接型を作ります。
//
// 復習　問3、問11、問12、06章Q01問5、06章Q02問12

export const DEFAULT_USER = { name: "ゲスト", age: 0, admin: false };

export function cloneUser() {}

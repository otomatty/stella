// 問18 型 UserId（文字列か数値）を定義して export し、sameUser(a: UserId, b: UserId) を書く。
// 文字列にしたときに同じなら true
//     例: sameUser(1, "1") → true
// 引数と戻り値に型注釈を付ける。
//
// 追加する関数も同じファイルから export します。
// distinctIds(ids: readonly UserId[]): UserId[]
// sameUser で一致するIDを重複とみなし、最初に出た型と値のまま残します。
// 数値の7と文字列の "7" は同じで "07" は別です。入力は変えません。
// 例 distinctIds(Object.freeze([7,"7","07",8,"8"])) → [7,"07",8]
//
// 復習 問5、問8、問17、02章Q04問9、02章Q05問14
// ここに型 UserId と関数 sameUser を書く

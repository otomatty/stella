// 問13 キーと値を入れ替えた新しい Map を返す
//     例: invert(Map { "red" => "赤" }) → Map { "赤" => "red" }
// 引数と戻り値に型注釈を付けます。
// 引数の Map は変更しません。
// 入れ替えた後のキーが同じなら、最初の位置で最後の値を残します。
//
// 追加する関数も同じファイルから export します。
// reverseGroups(data: ReadonlyMap<string, string>): Map<string, string[]>
// invert で失われる重複分も残すため、同じ値だった元のキーを登録順にすべて配列で持つ逆引き表を作ります。
// 元の値の初出順を保ちます。
//
// 復習 問4、問11、問12、07章Q05問19

export function invert() {}

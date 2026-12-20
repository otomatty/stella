// 問17 undefined なら null に変える
//     例: undefinedToNull(undefined) → null
// 引数と戻り値に型注釈を付ける。
// ?? で、値がない場合を扱う。
//
// 追加する関数も同じファイルから export します。
// phoneValues(list: readonly { phone?: string | null }[]): (string | null)[]
// 各連絡先の番号の前後の空白を除き、undefinedToNull で未設定と null をどちらも null にそろえます。
// 空文字と配列の位置は残します。
// 例 phoneValues([{}, {phone:null},{phone:" 03 "},{phone:" "}]) → [null,null,"03",""]
//
// 復習 問12、問14、問16、02章Q02問3、02章Q04問5

export function undefinedToNull() {}

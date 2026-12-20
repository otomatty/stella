// 問19 null でないものだけを半角スペースでつなぐ
//     例: joinPresent("山田", null) → "山田"
// 引数と戻り値に型注釈を付ける。
// === null または !== null で、値があるかを確かめる。
//
// 追加する関数も同じファイルから export します。
// uniqueNames(rows: readonly { first: string | null; last: string | null }[]): string[]
// joinPresent に姓、名の順で渡してつなぎ、結果の前後の空白を除きます。空欄と2回目以降の同名を除き、
// 順番は保ちます。
// 例 uniqueNames([{last:"山",first:"空"},{last:null,first:"山 空"},{last:"星",first:null}]) → ["山 空","星"]
//
// 復習 問11、問16、問18、02章Q01問12、02章Q05問14

export function joinPresent() {}

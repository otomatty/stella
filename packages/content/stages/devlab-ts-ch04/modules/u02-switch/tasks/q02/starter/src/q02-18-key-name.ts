// 問18 キーの番号 13 は "Enter"、27 は "Escape"、32 は "Space"、それ以外は "Other"
//     例: keyName(13) → "Enter"
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
// どの case にも当てはまらない値は default で扱います。
//
// 追加する関数も同じファイルから export します。
// readKeys(codes: readonly number[]): string[]
// keyName で変換します。Escape が出たら以降は対象外です。Other は除き、Enter と Space は出た順で残してください。
// 例　readKeys([13,1,32,27,13]) → ["Enter","Space"]
// keyName は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習　問4、問8、問17、03章Q08問4、04章Q01問7

export function keyName() {}

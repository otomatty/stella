// 問11 null か undefined なら true
//     例: isMissing(null) → true
// 引数と戻り値に型注釈を付ける。
// === null と === undefined で、どちらの場合も確かめる。
//
// 追加する関数も同じファイルから export します。
// fieldStatus(value: string | null | undefined): "未入力" | "空欄" | "記入済み"
// isMissing なら未入力、前後の空白を除いて空なら空欄、ほかは記入済みです。
// 例　fieldStatus(null) → "未入力"
//
// 復習　問4、問8、問10、03章Q01問7、03章Q02問17

export function isMissing() {}

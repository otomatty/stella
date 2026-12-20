// 問18 2つとも null でなければ true
//     例: bothPresent("a", null) → false
// 引数と戻り値に型注釈を付ける。
// === null または !== null で、値があるかを確かめる。
//
// 追加する関数も同じファイルから export します。
// contactStatus(rows: readonly [string | null, string | null][]): ("両方" | "片方" | "なし")[]
// メールと電話の組ごとに、bothPresent なら「両方」、両方が null なら「なし」、残りは「片方」。
// 空文字も設定済みです。
// 例 contactStatus([[null,null],["a",null],["",""],[null,"03"]]) → ["なし","片方","両方","片方"]
//
// 復習 問8、問12、問17、02章Q06問17、03章Q02問17

export function bothPresent() {}

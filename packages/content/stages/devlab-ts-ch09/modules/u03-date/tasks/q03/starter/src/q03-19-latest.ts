// 問19 いちばん新しい（後の）Date を返す。空なら undefined
//     例: latest([4月1日, 4月3日, 4月2日]) → 4月3日
// 引数と戻り値に型注釈を付けます。
// 配列の中の Date は変更しません。
// 引数の配列は変更しません。
//
// 追加する関数も同じファイルから export します。
// lastVisit(events: readonly { user: string; at: Date }[], blocked: ReadonlySet<string>): Map<string, Date>
// 除外対象の人と無効な日時を除き、名前ごとに latest で最新の記録を求めます。キーは有効な記録での初出順、
// 値は日時のコピーです。無効な日時は getTime() が NaN になります。
//
// 復習 問13、問16、問18、09章Q01問12、09章Q02問18

export function latest() {}

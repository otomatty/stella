// 問17 同じ月の最終日の 0時0分の Date を返す（翌月の 0日 は、その月の最終日になる）
//     例: endOfMonth(2026年4月15日) → 2026年4月30日
// 引数と戻り値に型注釈を付けます。
// Date では月を 0〜11（1月が 0）で数えます。
// ローカル時刻の年と月は getFullYear() と getMonth() で取り出します。
// 引数の Date は変更しません。
//
// 追加する関数も同じファイルから export します。
// lastWorkday(date: Date, closed: ReadonlySet<number>): Date | undefined
// endOfMonth から同じ月の中を1日ずつ戻り、土日と休みを除いた最後の平日の0時を返します。
// closed はその月の休みの日を1〜31で持ちます。全日休みなら undefined です。
//
// 復習　問5、問6、問12、09章Q01問3、09章Q02問6

export function endOfMonth() {}

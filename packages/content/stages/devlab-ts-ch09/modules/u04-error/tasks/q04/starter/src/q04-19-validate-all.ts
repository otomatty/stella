// 問19 values に負の数があれば AggregateError を投げる。
// errors は負の数ごとの RangeError(`${n} は負の数です`) の配列、message は "負の数があります"
//     例: validateAll([1, -2]) → AggregateError を投げる
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// validateDays(rows: readonly { date: Date; count: number }[]): Map<number, number>
// 有効な日付が渡されます。最初に validateAll で全件の count を検査し、負の数があればまとめて失敗します。
// 全件通れば、ローカル日付の0時のミリ秒値ごとに合計を初出順に返します。
//
// 復習　問3、問6、問18、09章Q01問11、09章Q02問17、09章Q03問12

export function validateAll() {}

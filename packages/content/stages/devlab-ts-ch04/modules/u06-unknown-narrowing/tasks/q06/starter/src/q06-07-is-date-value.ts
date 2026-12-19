// 問7 Date なら true（instanceof を使う）
//     例: isDateValue(new Date()) → true
// 引数と戻り値に型注釈を付けます。
// 日付として無効でも Date のインスタンスなら true にします。
//
// 追加する関数も同じファイルから export します。
// dateKind(value: unknown): "日付" | "無効" | "日付以外"
// Date でないものは「日付以外」、Date であり getTime() が NaN なら「無効」、
// それ以外は「日付」を返します。文字列を日付に変換しません。instanceof Date で型を絞ってから、
// Number.isNaN で確かめます。
// 例　dateKind(new Date(0)) → "日付"
//
// 復習　問1、問4、04章Q05問11

export function isDateValue() {}

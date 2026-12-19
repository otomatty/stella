// 問7 Date なら true（instanceof を使う）
//     例: isDateValue(new Date()) → true
// 引数と戻り値に型注釈を付けます。
export function isDateValue(value: unknown): boolean {
  return value instanceof Date;
}

export function dateKind(value: unknown): "日付" | "無効" | "日付以外" {
  if (!(value instanceof Date)) {
    return "日付以外";
  }
  return Number.isNaN(value.getTime()) ? "無効" : "日付";
}

// 問19 values に負の数があれば AggregateError を投げる。errors は負の数ごとの RangeError(`${n} は負の数です`) の配列、message は "負の数があります"
//     例: validateAll([1, -2]) → AggregateError を投げる
// 引数と戻り値に型注釈を付けます。

export function validateAll(values: number[]): void {
  const errors = values.filter((n) => n < 0).map((n) => new RangeError(`${n} は負の数です`));
  if (errors.length > 0) {
    throw new AggregateError(errors, "負の数があります");
  }
}

export function validateDays(rows: readonly { date: Date; count: number }[]): Map<number, number> {
  validateAll(rows.map((row) => row.count));
  const totals = new Map<number, number>();
  for (const { date, count } of rows) {
    const key = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    totals.set(key, (totals.get(key) ?? 0) + count);
  }
  return totals;
}

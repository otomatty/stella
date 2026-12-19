// 問12 a と b が同じ日付なら true（時刻は無視する）
//     例: isSameDay(4月1日 9:00, 4月1日 23:00) → true
// 引数と戻り値に型注釈を付けます。
// ローカル時刻の年月日は getFullYear()、getMonth()、getDate() で取り出します。
// 引数の Date は変更しません。

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function hoursOn(dates: readonly Date[], day: Date): number[] {
  const hours = new Set<number>();
  for (const d of dates) {
    if (isSameDay(d, day)) {
      hours.add(d.getHours());
    }
  }
  return [...hours].sort((a, b) => a - b);
}

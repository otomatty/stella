// 問7 h 時間後の新しい Date を返す（元の Date は変えない）
//     例: addHours(2026年4月1日 22:00, 3) → 2026年4月2日 1:00
// 引数と戻り値に型注釈を付けます。
// 日時を変更するときは new Date(date.getTime()) でコピーしてから変更します。

export function addHours(date: Date, h: number): Date {
  const result = new Date(date.getTime());
  result.setTime(result.getTime() + h * 3600000);
  return result;
}

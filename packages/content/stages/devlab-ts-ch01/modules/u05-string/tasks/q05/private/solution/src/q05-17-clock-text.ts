// 問17 時と分を「09:05」の形にする（どちらも2桁）
//     例: clockText(9, 5) → "09:05"
// 戻り値には型注釈を付けてください。
// padStart が使えます。
export function clockText(hour: number, minute: number): string {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function meetingLabel(title: string, hour: number, minute: number): string {
  if (
    !Number.isInteger(hour) ||
    !Number.isInteger(minute) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return "時刻エラー";
  }
  const t = title.trim();
  return `${clockText(hour, minute)} ${t === "" ? "無題" : t}`;
}

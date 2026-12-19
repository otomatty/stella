// 問20 店が開いていれば true。平日は9時以上18時未満、休日は10時以上15時未満に開いている
//     例: isOpen(9, false) → true
// 戻り値には型注釈を付けてください。
export function isOpen(hour: number, isHoliday: boolean): boolean {
  if (isHoliday) {
    return hour >= 10 && hour < 15;
  }
  return hour >= 9 && hour < 18;
}

export function canBook(
  name: string,
  day: number,
  hour: number,
  minute: number,
  duration: number,
  closed: boolean,
): boolean {
  if (
    name.trim() === "" ||
    closed ||
    day < 0 ||
    day > 6 ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59 ||
    duration <= 0
  ) {
    return false;
  }
  const holiday = day === 0 || day === 6;
  const end = hour * 60 + minute + duration;
  return isOpen(hour, holiday) && end <= (holiday ? 15 : 18) * 60;
}

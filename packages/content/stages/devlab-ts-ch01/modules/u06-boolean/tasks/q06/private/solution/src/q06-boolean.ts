// 問題
// 次の3つの関数を書いてください。引数と戻り値には型注釈を付けること。
//
// 1. isLeapYear(year)
//    うるう年なら true を返す
//    - 4で割り切れる年はうるう年
//    - ただし、100で割り切れる年はうるう年ではない
//    - ただし、400で割り切れる年はうるう年
//    例: isLeapYear(2024) → true、isLeapYear(1900) → false、isLeapYear(2000) → true
//
// 2. hasText(text)
//    空白以外の文字が1文字でもあれば true、なければ false を返す
//    例: hasText("  a ") → true、hasText("   ") → false
//    条件: 戻り値は true か false にする。text.trim().length のような数値を返さない
//
// 3. canEnter(age, hasTicket, isStaff)
//    イベント会場に入れるなら true を返す
//    - スタッフは、いつでも入れる
//    - スタッフでない人は、チケットを持っていて、かつ12歳以上なら入れる

export function isLeapYear(year: number): boolean {
  if (year % 400 === 0) {
    return true;
  }
  if (year % 100 === 0) {
    return false;
  }
  return year % 4 === 0;
}

export function hasText(text: string): boolean {
  return text.trim().length > 0;
}

export function canEnter(age: number, hasTicket: boolean, isStaff: boolean): boolean {
  return isStaff || (hasTicket && age >= 12);
}

export function canVisitFebruary(
  name: string,
  year: number,
  day: number,
  age: number,
  ticket: boolean,
  staff: boolean,
): boolean {
  const last = isLeapYear(year) ? 29 : 28;
  return year > 0 && day >= 1 && day <= last && hasText(name) && canEnter(age, ticket, staff);
}

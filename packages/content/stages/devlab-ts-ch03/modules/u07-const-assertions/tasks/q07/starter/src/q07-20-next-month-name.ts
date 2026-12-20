// 問20 月（1〜12）の次の月の名前を MONTH_NAMES から返す。12月の次は「1月」。範囲外なら Error を投げる
//     例: nextMonthName(12) → "1月"
// 引数と戻り値に型注釈を付ける。
//
// 追加する関数も同じファイルから export します。
// nextPeriods(periods: readonly ({ year: number } & { month: number })[]): { ok: true;
//   value: string[] } | { ok: false; error: number }
// 年は整数です。月が1〜12の整数でない行があれば、最初の該当位置（0始まり）で失敗します。
// 有効なら nextMonthName を使い、12月だけ年を1増やして翌月の表示を入力順で返します。
// 例 nextPeriods([{year:2025,month:12},{year:2026,month:1}]) → {ok:true,value:["2026年1月","2026年2月"]}
//
// 復習 問11、問14、問18、03章Q01問15、03章Q04問16、03章Q05問15、03章Q06問11

export const MONTH_NAMES = [
  "1月",
  "2月",
  "3月",
  "4月",
  "5月",
  "6月",
  "7月",
  "8月",
  "9月",
  "10月",
  "11月",
  "12月",
] as const;

export function nextMonthName() {}

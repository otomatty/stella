// 問20 翌月を求め、年をまたぐ場合も含めて表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// 定数 MONTH_NAMES は定義済み。
//
// 1. nextMonthName
//   引数: month（number）※ 月の番号
//   戻り値: string
//     month が1から11の整数 → MONTH_NAMES から取り出した翌月の名前
//     month が12 → MONTH_NAMES の "1月"
//     それ以外 → Error を投げる
//   例: nextMonthName(12) → "1月"
//   例: nextMonthName(0) → Error を投げる
//
// 2. nextPeriods
//   引数: periods（readonly ({ year: number } & { month: number })[]）※ year は整数
//   戻り値: { ok: true; value: string[] } | { ok: false; error: number }
//     1から12の整数でない month がある → ok は false。error は最初の該当位置（0始まり）
//     すべて有効 → ok は true。value は "2026年1月" の形の文字列を入力順に並べた配列
//     配列が空 → { ok: true, value: [] }
//   条件:
//     - 翌月の名前は nextMonthName で求める
//     - 元の月が12のときだけ、表示する年を1増やす
//   例:
//     periods: [{ year: 2025, month: 12 }, { year: 2026, month: 1 }]
//     結果: { ok: true, value: ["2026年1月", "2026年2月"] }
//   例: nextPeriods([{ year: 2026, month: 1.5 }]) → { ok: false, error: 0 }
//   （図は Web の問題ページにあります）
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

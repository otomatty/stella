// 問14 型 Limit（数値か "無制限"）を定義して export し、isWithinLimit(value: number, limit: Limit) を書く。"無制限" なら常に true、数値なら value が limit 以下で true
//     例: isWithinLimit(5, 3) → false
// 引数と戻り値に型注釈を付ける。
// 文字列のリテラル値と === で比較し、場合を分ける。

export type Limit = number | "無制限";

export function isWithinLimit(value: number, limit: Limit): boolean {
  return limit === "無制限" || value <= limit;
}

export function withinCount(values: readonly number[], limit: Limit): number {
  return values.filter((n) => n >= 0 && isWithinLimit(n, limit)).length;
}

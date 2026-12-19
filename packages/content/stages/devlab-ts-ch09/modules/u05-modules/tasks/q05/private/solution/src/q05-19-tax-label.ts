// 問19 TAX_RATE を import し、"消費税 10%" の形の文字列を返す taxLabel() を書く（TAX_RATE × 100 を Math.round で整数にする）
//     例: taxLabel() → "消費税 10%"
// import 元は ./shared/q05-modules.lib です。

import { TAX_RATE } from "./shared/q05-modules.lib";

export function taxLabel(): string {
  return `消費税 ${Math.round(TAX_RATE * 100)}%`;
}

import { priceWithTax, formatYen } from "./shared/q05-modules.lib";
export function dailySales(
  rows: readonly { at: Date; id: string; price: number }[],
): Map<string, string> {
  const seen = new Map<string, Set<string>>();
  const totals = new Map<string, number>();
  for (const { at, id, price } of rows) {
    if (Number.isNaN(at.getTime()) || price < 0) {
      throw new RangeError("売上が不正です");
    }
    const day = `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, "0")}-${String(at.getDate()).padStart(2, "0")}`;
    const ids = seen.get(day) ?? new Set<string>();
    if (ids.has(id)) {
      continue;
    }
    ids.add(id);
    seen.set(day, ids);
    totals.set(day, (totals.get(day) ?? 0) + priceWithTax(price));
  }
  const labels = new Map<string, string>();
  for (const [day, amount] of totals) {
    labels.set(day, `${formatYen(amount)}（${taxLabel()}）`);
  }
  return labels;
}

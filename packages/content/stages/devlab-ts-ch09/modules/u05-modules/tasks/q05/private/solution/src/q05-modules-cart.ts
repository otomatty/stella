// モジュールに分ける: カートの計算（応用問題）
import formatYen, { formatDays } from "./q05-modules-format";
import { priceWithTax, linePrice } from "./q05-modules-price";

export class ValidationError extends Error {
  readonly field: string;

  constructor(field: string, message: string) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

export type CartItem = { name: string; price: number; quantity: number };

// 同じ名前の商品があれば数を足し、なければ末尾に足した新しい配列を返す
export function addItem(items: readonly CartItem[], item: CartItem): CartItem[] {
  if (!Number.isInteger(item.quantity) || item.quantity < 1) {
    throw new ValidationError("quantity", "数量は1以上の整数にしてください");
  }
  if (!items.some((i) => i.name === item.name)) {
    return [...items, item];
  }
  return items.map((i) =>
    i.name === item.name ? { ...i, quantity: i.quantity + item.quantity } : i,
  );
}

// 税込みの合計金額
export function cartTotal(items: readonly CartItem[]): number {
  return items.reduce((sum, i) => sum + priceWithTax(i.price) * i.quantity, 0);
}

// "2種類 合計880円" の形の文字列
export function cartSummary(items: readonly CartItem[]): string {
  return `${items.length}種類 合計${formatYen(cartTotal(items))}`;
}

export type Order = { id: string; at: Date; item: CartItem };
export function orderReport(orders: readonly Order[]): string[] {
  const totals = new Map<string, number>();
  const seen = new Map<string, Set<string>>();
  for (const { id, at, item } of orders) {
    const day = `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, "0")}-${String(at.getDate()).padStart(2, "0")}`;
    const ids = seen.get(day) ?? new Set<string>();
    if (ids.has(id)) {
      continue;
    }
    ids.add(id);
    seen.set(day, ids);
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new ValidationError("quantity", "数量は1以上の整数にしてください");
    }
    totals.set(day, (totals.get(day) ?? 0) + linePrice(item.price, item.quantity));
  }
  return formatDays(totals);
}

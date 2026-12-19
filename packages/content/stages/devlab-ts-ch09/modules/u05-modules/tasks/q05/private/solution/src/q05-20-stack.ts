// 問20 下のクラス Stack を export する
//     例: new Stack() で作れる

export class Stack {
  private items: number[] = [];

  push(n: number): void {
    this.items.push(n);
  }

  pop(): number | undefined {
    return this.items.pop();
  }

  get size(): number {
    return this.items.length;
  }
}

import { priceWithTax, formatYen } from "./shared/q05-modules.lib";
export type Receipt = { id: string; at: Date; action: "buy" | "undo"; price: number };
export function receipts(events: readonly Receipt[]): Map<string, string> {
  const stacks = new Map<string, Stack>();
  const seen = new Map<string, Set<string>>();
  for (const { at, id, action, price } of events) {
    if (
      Number.isNaN(at.getTime()) ||
      (action === "buy" && (!Number.isInteger(price) || price < 0))
    ) {
      throw new RangeError("記録が不正です");
    }
    const day = `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, "0")}-${String(at.getDate()).padStart(2, "0")}`;
    const ids = seen.get(day) ?? new Set<string>();
    if (ids.has(id)) {
      continue;
    }
    ids.add(id);
    seen.set(day, ids);
    const stack = stacks.get(day) ?? new Stack();
    stacks.set(day, stack);
    if (action === "buy") {
      stack.push(priceWithTax(price));
    } else {
      stack.pop();
    }
  }
  const out = new Map<string, string>();
  for (const [day, stack] of stacks) {
    let total = 0;
    while (stack.size > 0) {
      total += stack.pop() ?? 0;
    }
    out.set(day, formatYen(total));
  }
  return out;
}

// 問題
// 関数を引数として受け取る関数を書いてください。関数の型は (price: number) => number のように書く。
// 中では map や filter を使わず、for-of で回して、受け取った関数を自分で呼ぶこと。
//
// 1. applyRule(prices, rule)
//    それぞれの価格に rule を当てはめた新しい配列を返す。引数の配列は readonly number[]
//    例: applyRule([100, 200], (p) => p * 2) → [200, 400]
//
// 2. countIf(items, predicate)
//    predicate が true を返す要素の数を返す。引数の配列は readonly string[]
//
// 3. findFirst(numbers, predicate)
//    predicate が true を返す最初の要素を返す。なければ undefined
//
// 4. repeatCall(times, fn)
//    fn を times 回呼ぶ。fn には 0, 1, 2… と、何回目かを渡す。何も返さない

export function applyRule(prices: readonly number[], rule: (price: number) => number): number[] {
  const result: number[] = [];
  for (const price of prices) {
    result.push(rule(price));
  }
  return result;
}

export function countIf(items: readonly string[], predicate: (item: string) => boolean): number {
  let count = 0;
  for (const item of items) {
    if (predicate(item)) {
      count++;
    }
  }
  return count;
}

export function findFirst(
  numbers: readonly number[],
  predicate: (n: number) => boolean,
): number | undefined {
  for (const n of numbers) {
    if (predicate(n)) {
      return n;
    }
  }
  return undefined;
}

export function repeatCall(times: number, fn: (i: number) => void): void {
  for (let i = 0; i < times; i++) {
    fn(i);
  }
}

export function checkout(
  { rule, minimum = 0, log }: { rule: (n: number) => number; minimum?: number; log: string[] },
  ...baskets: (readonly number[])[]
): { total: number; count: number; first: number | undefined } {
  const raw: number[] = [];
  for (const basket of baskets) {
    raw.push(...basket);
  }
  const values = applyRule(raw, rule);
  const labels: string[] = [];
  let total = 0;
  repeatCall(values.length, (i) => {
    const value = values[i] ?? 0;
    const keep = value >= minimum;
    if (keep) {
      total += value;
    }
    const label = keep ? "採用" : "除外";
    labels.push(label);
    log.push(`${value}: ${label}`);
  });
  return {
    total,
    count: countIf(labels, (s) => s === "採用"),
    first: findFirst(values, (n) => n >= minimum),
  };
}

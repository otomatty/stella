// 問12 price の合計を返す。引数は readonly (Named & Priced)[]
//     例: totalOf([りんご 150円, みかん 80円]) → 230
// 引数と戻り値に型注釈を付ける。

export type Named = { name: string };

export type Priced = { price: number };

export function totalOf(items: readonly (Named & Priced)[]): number {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}

export function selectedTotal(items: readonly (Named & Priced)[], cap: number | "無制限"): number {
  return totalOf(
    items.filter((item) => item.name.trim() !== "" && (cap === "無制限" || item.price <= cap)),
  );
}

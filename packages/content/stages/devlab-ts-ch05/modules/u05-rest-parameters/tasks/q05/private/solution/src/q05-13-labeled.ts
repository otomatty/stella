// 問13 1つ目の引数 label に続けて、残りを「, 」でつなぐ。「[label] a, b」の形。残りがなければ「[label]」
//     例: labeled("todo", "買い物", "掃除") → "[todo] 買い物, 掃除"
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。

export function labeled(label: string, ...items: string[]): string {
  return items.length === 0 ? `[${label}]` : `[${label}] ${items.join(", ")}`;
}

export function appendLabel(log: string[], label: string, ...items: string[]): void {
  const unique: string[] = [];
  for (const s of items) {
    const value = s.trim();
    if (value !== "" && !unique.includes(value)) {
      unique.push(value);
    }
  }
  log.push(labeled(label, ...unique));
}

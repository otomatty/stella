// 問17 [名前, 数] を「りんご × 3」の形にする
//     例: entryText(["りんご", 3]) → "りんご × 3"
// 引数と戻り値には型注釈を付けます。
// タプルの要素は配列の分割代入で取り出せます。
export function entryText([name, count]: [string, number]): string {
  return `${name} × ${count}`;
}

export function orderList(entries: readonly [string, number][]): string {
  const labels: string[] = [];
  for (const [name, n] of entries) {
    const item = name.trim();
    if (item !== "" && n > 0) {
      labels.push(entryText([item, n]));
    }
  }
  return labels.join("、");
}

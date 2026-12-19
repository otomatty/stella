// 問18 item を times 個並べた配列を返す
//     例: repeatItem("x", 3) → ["x", "x", "x"]
// 引数と戻り値には型注釈を付けます。
export function repeatItem(item: string, times: number): string[] {
  const result: string[] = [];
  for (let i = 0; i < times; i++) {
    result.push(item);
  }
  return result;
}

export function seatLabels(row: string, count: number, options: { start?: number }): string[] {
  const name = row.trim().toUpperCase();
  if (name === "") {
    throw new Error("列名が必要です");
  }
  const start = options.start ?? 1;
  let n = start;
  const result: string[] = [];
  for (const r of repeatItem(name, count)) {
    result.push(`${r}-${n}`);
    n++;
  }
  return result;
}

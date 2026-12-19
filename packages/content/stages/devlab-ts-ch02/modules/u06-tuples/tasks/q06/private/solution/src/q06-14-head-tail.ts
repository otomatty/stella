// 問14 配列を [最初の要素, 残りの配列] に分ける。空の配列なら [undefined, []]
//     例: headTail(["a", "b", "c"]) → ["a", ["b", "c"]]
// 引数と戻り値には型注釈を付けます。
export function headTail(items: readonly string[]): [string | undefined, string[]] {
  return [items[0], items.slice(1)];
}

export function nextTask(tasks: readonly string[]): [string | undefined, string[]] {
  const items = tasks.map((t) => t.trim()).filter((t) => t !== "");
  return headTail(items);
}

// 問10 target が何番目（0から数える）にあるかを返す。なければ -1
//     例: positionOf(["a", "b"], "b") → 1
// 引数と戻り値には型注釈を付けます。
// 要素の位置を調べるには indexOf が使えます。
export function positionOf(items: readonly string[], target: string): number {
  return items.indexOf(target);
}

export function findName(items: readonly string[], target: string): number {
  const key = target.trim().toLowerCase();
  if (key === "") {
    return -1;
  }
  return positionOf(
    items.map((item) => item.trim().toLowerCase()),
    key,
  );
}

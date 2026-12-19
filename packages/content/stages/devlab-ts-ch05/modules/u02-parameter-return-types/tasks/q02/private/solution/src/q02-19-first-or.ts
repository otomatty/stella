// 問19 最初の要素を返す。空の配列なら fallback
//     例: firstOr([], "なし") → "なし"
// 引数と戻り値には型注釈を付けてください。

export function firstOr(items: readonly string[], fallback: string): string {
  return items[0] ?? fallback;
}

export function selectLabel(
  labels: readonly string[],
  target: { name: string },
  fallback: string,
): boolean {
  const clean = labels.map((v) => v.trim()).filter((v) => v !== "");
  const chosen = firstOr(clean, fallback);
  if (target.name === chosen) {
    return false;
  }
  target.name = chosen;
  return true;
}

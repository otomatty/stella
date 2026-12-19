// 問20 各要素を [番号, 要素] のタプルにした配列を返す（番号は0から）
//     例: withIndex(["a", "b"]) → [[0, "a"], [1, "b"]]
// 引数と戻り値には型注釈を付けます。
export function withIndex(items: readonly string[]): [number, string][] {
  return items.map((item, i): [number, string] => [i, item]);
}

export function directory(items: readonly string[]): [number, string][] {
  const seen: string[] = [];
  const result: [number, string][] = [];
  for (const [i, text] of withIndex(items)) {
    const name = text.trim();
    const key = name.toLowerCase();
    if (name !== "" && !seen.includes(key)) {
      seen.push(key);
      result.push([i + 1, name]);
    }
  }
  return result;
}

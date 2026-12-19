// 問20 文字ごとの出てきた回数を Record<string, number> で返す
//     例: countLetters("aab") → { a: 2, b: 1 }
// 引数と戻り値に型注釈を付けます。

export function countLetters(text: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const char of text) {
    counts[char] = (counts[char] ?? 0) + 1;
  }
  return counts;
}

export type Letter = { char: string; count: number; first: number };
export function frequent(
  texts: readonly string[],
  options: Partial<{ min: number; limit: number }>,
): Pick<Letter, "char" | "count">[] {
  const rows: Letter[] = [];
  for (const text of texts) {
    const counts = countLetters(text);
    const keys: string[] = [];
    for (const ch of text) {
      if (!keys.includes(ch)) {
        keys.push(ch);
      }
    }
    for (const char of keys) {
      const count = counts[char] ?? 0;
      const row = rows.find((r) => r.char === char);
      if (row === undefined) {
        rows.push({ char, count, first: rows.length });
      } else {
        row.count += count;
      }
    }
  }
  return rows
    .filter((row) => row.count >= (options.min ?? 1))
    .sort((a, b) => b.count - a.count || a.first - b.first)
    .slice(0, options.limit)
    .map(({ char, count }) => ({ char, count }));
}

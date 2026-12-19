// 問11 それぞれの文字列に fn を当てはめた配列を返す
//     例: mapStrings(["a"], (s) => s.toUpperCase()) → ["A"]
// 引数と戻り値には型注釈を付けてください。
// コールバックの型は (n: number) => number のように書いてください。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。

export function mapStrings(items: readonly string[], fn: (s: string) => string): string[] {
  const result: string[] = [];
  for (const item of items) {
    result.push(fn(item));
  }
  return result;
}

export function formatWords(
  words: readonly string[],
  fn: (word: string) => string,
  separator: string,
): string {
  const kept: string[] = [];
  for (const s of mapStrings(words, fn)) {
    if (s !== "") {
      kept.push(s);
    }
  }
  return kept.join(separator);
}

// 問18 2つとも null でなければ true
//     例: bothPresent("a", null) → false
// 引数と戻り値に型注釈を付ける。
// === null または !== null で、値があるかを確かめる。

export function bothPresent(a: string | null, b: string | null): boolean {
  return a !== null && b !== null;
}

export function contactStatus(
  rows: readonly [string | null, string | null][],
): ("両方" | "片方" | "なし")[] {
  return rows.map(([a, b]) => {
    if (bothPresent(a, b)) {
      return "両方";
    }
    return a === null && b === null ? "なし" : "片方";
  });
}

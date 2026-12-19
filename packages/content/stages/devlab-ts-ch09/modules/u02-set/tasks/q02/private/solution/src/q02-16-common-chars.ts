// 問16 a と b の両方に出てくる文字を、a の順に重複なくつないだ文字列を返す
//     例: commonChars("banana", "cabin") → "ban"
// 引数と戻り値に型注釈を付けます。
// 重複や要素の有無を調べるために Set を使います。
// Set の要素をスプレッド構文で配列にします。
// 要素が Set にあるかは has() で調べます。

export function commonChars(a: string, b: string): string {
  const inB = new Set(b);
  return [...new Set(a)].filter((char) => inB.has(char)).join("");
}

export function sharedCounts(a: string, b: string): Map<string, number> {
  const out = new Map<string, number>();
  for (const ch of commonChars(a, b)) {
    out.set(ch, 0);
  }
  for (const ch of a + b) {
    const old = out.get(ch);
    if (old !== undefined) {
      out.set(ch, old + 1);
    }
  }
  return out;
}

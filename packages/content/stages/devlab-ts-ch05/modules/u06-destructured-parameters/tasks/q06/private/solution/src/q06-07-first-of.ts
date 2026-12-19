// 問7 配列を [first] で受け取り、最初の要素を返す。なければ undefined
//     例: firstOf(["a", "b"]) → "a"
// 引数と戻り値には型注釈を付けてください。

export function firstOf([first]: readonly string[]): string | undefined {
  return first;
}

export function firstName([first = "匿名"]: readonly string[]): string {
  return first.trim();
}

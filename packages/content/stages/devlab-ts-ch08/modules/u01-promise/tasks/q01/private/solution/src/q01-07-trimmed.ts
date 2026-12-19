// 問7 then で、promise の文字列の前後の空白を取り除く
//     例: trimmed(Promise.resolve("  a ")) → "a" で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function trimmed(promise: Promise<string>): Promise<string> {
  return promise.then((text) => text.trim());
}

export function sizeAfterTrim(promise: Promise<string>): Promise<number> {
  return trimmed(promise).then((s) => s.length);
}

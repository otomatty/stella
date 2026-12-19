// 問16 text をつなげていき、ちょうど length 文字にして返す（長くなった分は切る）
//     例: repeatToLength("ab", 5) → "ababa"
// 引数と戻り値に型注釈を付けます。
// 繰り返しには while 文を使います。
export function repeatToLength(text: string, length: number): string {
  if (text === "") {
    return "";
  }
  let result = "";
  while (result.length < length) {
    result += text;
  }
  return result.slice(0, length);
}

export function paddedLabels(labels: readonly string[], width: number, fill: string): string[] {
  const result: string[] = [];
  for (const label of labels) {
    const text = label.slice(0, width);
    result.push(`${text}${repeatToLength(fill, width - text.length)}`);
  }
  return result;
}

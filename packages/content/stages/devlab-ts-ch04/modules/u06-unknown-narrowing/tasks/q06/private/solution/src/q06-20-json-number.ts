// 問20 JSON.parse(text) の結果が数値ならそれを、そうでなければ null を返す。JSON として読めなくても null
//     例: jsonNumber("42") → 42
// 引数と戻り値に型注釈を付けます。
// JSON.parse の結果を unknown として受け取り、typeof で数値か確かめます。
export function jsonNumber(text: string): number | null {
  try {
    const value: unknown = JSON.parse(text);
    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
}

export function readMetrics(texts: readonly string[]): { sum: number; invalid: number[] } {
  let sum = 0;
  const invalid: number[] = [];
  for (const [i, text] of texts.entries()) {
    const value = jsonNumber(text);
    if (value !== null && Number.isFinite(value)) {
      sum += value;
      continue;
    }
    try {
      const data: unknown = JSON.parse(text);
      if (
        typeof data === "object" &&
        data !== null &&
        !Array.isArray(data) &&
        "value" in data &&
        typeof data.value === "number" &&
        Number.isFinite(data.value)
      ) {
        sum += data.value;
        continue;
      }
    } catch {
      invalid.push(i);
      continue;
    }
    invalid.push(i);
  }
  return { sum, invalid };
}

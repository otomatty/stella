// 問19 整数の文字列なら { ok: true, value }、そうでなければ { ok: false, error: "整数ではありません: <text>" } を返す（例外は投げない）
//     例: tryParseInt("12") → { ok: true, value: 12 }
// 引数と戻り値に型注釈を付けます。
// 取り出した数値の文字列は Number で変換します。
export function tryParseInt(
  text: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!/^-?\d+$/.test(text)) {
    return { ok: false, error: `整数ではありません: ${text}` };
  }
  return { ok: true, value: Number(text) };
}

export function integersUntilEnd(items: readonly string[]): { values: number[]; errors: string[] } {
  const values: number[] = [];
  const errors: string[] = [];
  for (const raw of items) {
    const text = raw.trim();
    if (text === "END") {
      break;
    }
    if (text === "") {
      continue;
    }
    const result = tryParseInt(text);
    if (result.ok) {
      values.push(result.value);
    } else {
      errors.push(result.error);
    }
  }
  return { values, errors };
}

export function totalUntilEnd(items: readonly string[], strict: boolean): number {
  const { values, errors } = integersUntilEnd(items);
  const first = errors[0];
  if (strict && first !== undefined) {
    throw new Error(first);
  }
  let total = 0;
  for (const value of values) {
    total += value;
  }
  return total;
}

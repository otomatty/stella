// 問12 BigInt(text) を返す。例外が出たら null を返す
//     例: toBigIntOrNull("123") → 123n
// 引数と戻り値に型注釈を付けます。
// BigInt(text) を try-catch で囲みます。
export function toBigIntOrNull(text: string): bigint | null {
  try {
    return BigInt(text);
  } catch {
    return null;
  }
}

export function bigTotal(inputs: readonly string[]): bigint | null {
  let count = 0;
  let total = 0n;
  for (const text of inputs) {
    if (text.trim() !== "") {
      const value = toBigIntOrNull(text);
      if (value !== null) {
        count++;
        total += value;
      }
    }
  }
  return count === 0 ? null : total;
}

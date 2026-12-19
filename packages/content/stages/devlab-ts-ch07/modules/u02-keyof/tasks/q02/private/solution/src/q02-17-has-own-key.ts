// 問17 obj に key のプロパティがあれば true（key in obj）
//     例: hasOwnKey({ a: 1 }, "a") → true
// 引数と戻り値に型注釈を付けます。

export function hasOwnKey(obj: object, key: string): boolean {
  return Object.hasOwn(obj, key);
}

export const SETTINGS = { theme: "light", fontSize: 14, beta: false };
export function presentSettings(
  obj: object,
  keys: readonly (keyof typeof SETTINGS)[],
): (keyof typeof SETTINGS)[] {
  const out: (keyof typeof SETTINGS)[] = [];
  for (const k of keys) {
    if (hasOwnKey(obj, k) && !out.includes(k)) {
      out.push(k);
    }
  }
  return out;
}

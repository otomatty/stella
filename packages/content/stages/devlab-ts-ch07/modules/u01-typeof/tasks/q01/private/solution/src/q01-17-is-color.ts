// 問17 文字列が COLORS のどれかなら true。戻り値の型は text is (typeof COLORS)[number]
//     例: isColor("red") → true
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。

export const COLORS = ["red", "green", "blue"] as const;

export function isColor(text: string): text is (typeof COLORS)[number] {
  return COLORS.some((color) => color === text);
}

export function palette(
  raw: readonly string[],
  reject: (s: string) => void,
): (typeof COLORS)[number][] {
  const out: (typeof COLORS)[number][] = [];
  for (const v of raw) {
    const color = v.trim().toLowerCase();
    if (!isColor(color)) {
      reject(v);
    } else if (!out.includes(color)) {
      out.push(color);
    }
  }
  return out;
}

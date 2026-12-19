// 問17 Readonly<Options> を "12px black" の形にする。bold が true なら後ろに " 太字" を付ける
//     例: describeOptions({ size: 12, color: "black", bold: true }) → "12px black 太字"
// 引数と戻り値に型注釈を付けます。

export type Options = { size: number; color: string; bold: boolean };

export function describeOptions(options: Readonly<Options>): string {
  const base = `${options.size}px ${options.color}`;
  return options.bold ? `${base} 太字` : base;
}

export function descriptions(
  start: Readonly<Options>,
  changes: readonly Partial<Options>[],
): string[] {
  let current = start;
  const rows: string[] = [];
  for (const patch of changes) {
    const next = { ...current, ...patch };
    const text = describeOptions(next);
    if (text !== describeOptions(current)) {
      rows.push(text);
    }
    current = next;
  }
  return rows;
}

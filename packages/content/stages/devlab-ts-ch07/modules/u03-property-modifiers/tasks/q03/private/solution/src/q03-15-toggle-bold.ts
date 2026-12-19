// 問15 Readonly<Options> を受け取り、bold を反転した新しい Options を返す
//     例: toggleBold({ size: 12, color: "black", bold: false }).bold → true
// 引数と戻り値に型注釈を付けます。

export type Options = { size: number; color: string; bold: boolean };

export function toggleBold(options: Readonly<Options>): Options {
  return { ...options, bold: !options.bold };
}

export function switchBold(input: Readonly<Options>, n: number): Readonly<Options>[] {
  const changes: Readonly<Options>[] = [];
  let current = input;
  for (let i = 0; i < n; i++) {
    current = Object.freeze(toggleBold(current));
    changes.push(current);
  }
  return changes;
}

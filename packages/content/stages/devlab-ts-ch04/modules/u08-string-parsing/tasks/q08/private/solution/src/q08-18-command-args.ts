// 問18 最初の単語より後ろの単語を、配列で返す（空白がいくつ続いてもよい）
//     例: commandArgs("add  1   2") → ["1", "2"]
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
export function commandArgs(text: string): string[] {
  const words = text.trim().split(/\s+/);
  return words.slice(1).filter((word) => word !== "");
}

export function numericArgs(line: string): number[] | null {
  const args = commandArgs(line);
  if (args.length !== 2) {
    return null;
  }
  const values: number[] = [];
  for (const arg of args) {
    const value = Number(arg);
    if (!Number.isFinite(value)) {
      return null;
    }
    values.push(value);
  }
  return values;
}

export function validPairs(lines: readonly unknown[]): [number, number][] {
  const out: [number, number][] = [];
  for (const line of lines) {
    if (typeof line !== "string") {
      continue;
    }
    const pair = numericArgs(line);
    if (pair !== null) {
      const [first, second] = pair;
      if (first !== undefined && second !== undefined) {
        out.push([first, second]);
      }
    }
  }
  return out;
}

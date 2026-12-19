// 問9 1つでも true なら true。引数がなければ false
//     例: anyTrue(false, true) → true
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。

export function anyTrue(...flags: boolean[]): boolean {
  return flags.some((flag) => flag);
}

export function warnIfAny(lines: string[], text: string, ...flags: boolean[]): void {
  if (anyTrue(...flags)) {
    lines.push(text);
  }
}

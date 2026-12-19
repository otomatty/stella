// 問14 引数を受け取らず、何もしない関数（中身は空でよいが、ESLint の no-empty-function に引っかからないよう、中にコメントを1行書く）
//     例: doNothing() → undefined
// 戻り値の型は void と明記してください。

export function doNothing(): void {
  // 何もしない
}

export function recordIfNew(log: string[], text: string): boolean {
  const value = text.trim();
  if (value === "" || log.at(-1) === value) {
    doNothing();
    return false;
  }
  log.push(value);
  return true;
}

// 問10 名前の最初の1文字を返す
//     例: initial("Taro") → "T"
// 戻り値には型注釈を付けてください。
export function initial(name: string): string {
  return name.slice(0, 1);
}

export function initials(last: string, first: string): string {
  const a = initial(last);
  const b = initial(first);
  return a === "" || b === "" ? "" : `${a}.${b}`;
}

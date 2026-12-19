// 問11 キーと値を入れ替えたオブジェクトを返す
//     例: invert({ a: "x", b: "y" }) → { x: "a", y: "b" }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: string } の形で書きます。
// キーと値を順に見るには Object.entries を使います。
// 元のオブジェクトは変えず、新しいオブジェクトにまとめます。
export function invert(record: { [key: string]: string }): { [value: string]: string } {
  const entries: [string, string][] = [];
  for (const [key, value] of Object.entries(record)) {
    entries.push([value, key]);
  }
  return Object.fromEntries(entries);
}

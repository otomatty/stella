// 問13 key を除いた、新しいオブジェクトを返す（元は変えない）
//     例: removeKey({ a: 1, b: 2 }, "a") → { b: 2 }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーと値を順に見るには Object.entries を使います。
export function removeKey(
  record: { [key: string]: number },
  key: string,
): { [key: string]: number } {
  const selected: [string, number][] = [];
  for (const [k, value] of Object.entries(record)) {
    if (k !== key) {
      selected.push([k, value]);
    }
  }
  return Object.fromEntries(selected);
}

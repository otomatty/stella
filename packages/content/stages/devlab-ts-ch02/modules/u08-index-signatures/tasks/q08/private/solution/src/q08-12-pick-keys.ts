// 問12 keys に含まれるキーだけを取り出した、新しいオブジェクトを返す。record にないキーは無視する
//     例: pickKeys({ a: 1, b: 2, c: 3 }, ["a", "c", "z"]) → { a: 1, c: 3 }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーから取り出した値が undefined かどうかを確かめます。
export function pickKeys(
  record: { [key: string]: number },
  keys: readonly string[],
): { [key: string]: number } {
  const selected: [string, number][] = [];
  for (const key of keys) {
    const value = record[key];
    if (Object.hasOwn(record, key) && value !== undefined) {
      selected.push([key, value]);
    }
  }
  return Object.fromEntries(selected);
}

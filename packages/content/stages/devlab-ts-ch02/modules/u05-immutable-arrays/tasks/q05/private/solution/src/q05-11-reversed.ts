// 問11 逆順に並べた新しい配列を返す
//     例: reversed(["a", "b", "c"]) → ["c", "b", "a"]
// 引数と戻り値には型注釈を付けます。
// [...配列] でコピーしてから reverse で逆順にします。
export function reversed(items: readonly string[]): string[] {
  return [...items].reverse();
}

export function recent(items: readonly string[], limit: number): string[] {
  return reversed(items).slice(0, limit);
}

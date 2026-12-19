// 問14 values の要素がすべて set にあれば true
//     例: hasAll(Set { "read", "write" }, ["read"]) → true
// 引数と戻り値に型注釈を付けます。
// 引数の配列は変更しません。
// 引数の Set は変更しません。
// 要素が Set にあるかは has() で調べます。

export function hasAll(set: Set<string>, values: string[]): boolean {
  return values.every((value) => set.has(value));
}

export function unmet(
  groups: ReadonlyMap<string, string[]>,
  selected: Set<string>,
): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const [group, values] of groups) {
    if (!hasAll(selected, values)) {
      out.set(
        group,
        [...new Set(values)].filter((x) => !selected.has(x)),
      );
    }
  }
  return out;
}

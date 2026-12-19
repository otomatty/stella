// 問15 values の要素のどれか1つでも set にあれば true
//     例: hasAny(Set { "read" }, ["write", "read"]) → true
// 引数と戻り値に型注釈を付けます。
// 引数の配列は変更しません。
// 引数の Set は変更しません。
// 要素が Set にあるかは has() で調べます。

export function hasAny(set: Set<string>, values: string[]): boolean {
  return values.some((value) => set.has(value));
}

export function matchingGroups(
  groups: ReadonlyMap<string, string[]>,
  selected: Set<string>,
  denied: Set<string>,
): string[] {
  const out: string[] = [];
  for (const [name, values] of groups) {
    if (hasAny(selected, values) && !hasAny(denied, values)) {
      out.push(name);
    }
  }
  return out;
}

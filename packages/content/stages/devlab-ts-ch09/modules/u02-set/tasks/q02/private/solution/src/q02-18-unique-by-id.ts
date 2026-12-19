// 問18 同じ id のユーザーは最初の1人だけを残した配列を返す
//     例: uniqueById([{ id: 1, name: "山田" }, { id: 1, name: "山田2" }]) → [{ id: 1, name: "山田" }]
// 引数と戻り値に型注釈を付けます。
// 重複や要素の有無を調べるために Set を使います。
// 引数の配列は変更しません。
// 定義済みの User 型を使います。

export type User = { id: number; name: string };

export function uniqueById(users: User[]): User[] {
  const seen = new Set<number>();
  return users.filter((user) => {
    if (seen.has(user.id)) {
      return false;
    }
    seen.add(user.id);
    return true;
  });
}

export function aliases(users: User[]): Map<number, string[]> {
  const groups = new Map<number, Set<string>>();
  for (const user of uniqueById(users)) {
    groups.set(user.id, new Set());
  }
  for (const user of users) {
    groups.get(user.id)?.add(user.name);
  }
  const out = new Map<number, string[]>();
  for (const [id, names] of groups) {
    out.set(id, [...names]);
  }
  return out;
}

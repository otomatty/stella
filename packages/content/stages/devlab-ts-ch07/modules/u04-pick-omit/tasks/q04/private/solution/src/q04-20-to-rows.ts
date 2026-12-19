// 問20 型 UserRow を Pick<User, "id" | "name" | "age"> として作る。toRows(users) で UserRow の配列を id の小さい順に返す
//     例: toRows(users) → [{ id: 1, name: "山田", age: 30 }, …]
// 引数と戻り値に型注釈を付けます。

export type User = { id: number; name: string; email: string; password: string; age: number };

export type UserRow = Pick<User, "id" | "name" | "age">;

export function toRows(users: readonly User[]): UserRow[] {
  return users.map((u) => ({ id: u.id, name: u.name, age: u.age })).sort((a, b) => a.id - b.id);
}

export type SortKey = keyof Omit<ReturnType<typeof toRows>[number], "name">;

export function updatedRows(
  users: readonly User[],
  edits: readonly (Pick<User, "id"> & Partial<Pick<User, "name" | "age">>)[],
  key: SortKey,
): Readonly<UserRow>[] {
  const rows = toRows(users);
  for (const edit of edits) {
    const row = rows.find((r) => r.id === edit.id);
    if (row !== undefined) {
      row.age = edit.age ?? row.age;
      row.name = edit.name ?? row.name;
    }
  }
  return rows.sort((a, b) => a[key] - b[key]).map((x) => Object.freeze(x));
}

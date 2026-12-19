// 問16 オブジェクトのキーの数を返す。引数の型は object
//     例: keyCount({ a: 1, b: 2 }) → 2
// 引数と戻り値に型注釈を付けます。

export function keyCount(obj: object): number {
  return Object.keys(obj).length;
}

export type User = { id: number; name: string; email: string; age: number };
export function inspectKeys(
  user: User,
  requested: readonly (keyof User)[],
): { count: number; missing: (keyof User)[] } {
  const keys: (keyof User)[] = ["id", "name", "email", "age"];
  const missing = keys.filter((k) => !requested.includes(k));
  return { count: keyCount(user) - missing.length, missing };
}

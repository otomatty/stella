// 問13 try・catch で、取得できれば名前、失敗したら "不明" を返す
//     例: safeName(9) → "不明" で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
// ユーザーの取得には定義済みの fetchUser を使ってください。

export type User = { id: number; name: string; age: number };

const USERS: User[] = [
  { id: 1, name: "山田", age: 34 },
  { id: 2, name: "佐藤", age: 19 },
  { id: 3, name: "鈴木", age: 52 },
  { id: 4, name: "田中", age: 20 },
];

// id のユーザーを取得する。いなければ失敗する
export function fetchUser(id: number): Promise<User> {
  const user = USERS.find((u) => u.id === id);
  return user === undefined
    ? Promise.reject(new Error(`ユーザー ${id} はいません`))
    : Promise.resolve(user);
}

export async function safeName(id: number): Promise<string> {
  try {
    const user = await fetchUser(id);
    return user.name;
  } catch {
    return "不明";
  }
}

export async function safeNames(ids: readonly number[]): Promise<string[]> {
  return await Promise.all(ids.map((id) => safeName(id)));
}

// 問9 ids のユーザーを for...of と await で1人ずつ順番に取得し、名前の配列を返す
//     例: namesInOrder([3, 1]) → ["鈴木", "山田"] で解決する
// async 関数として書いてください。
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

export async function namesInOrder(
  ids: readonly number[],
  load: typeof fetchUser = fetchUser,
): Promise<string[]> {
  const names: string[] = [];
  for (const id of ids) {
    const user = await load(id);
    names.push(user.name);
  }
  return names;
}

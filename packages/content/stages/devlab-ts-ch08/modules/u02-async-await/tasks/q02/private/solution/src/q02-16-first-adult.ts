// 問16 ids のユーザーを順番に取得し、最初に見つかった20歳以上の人の名前を返す。失敗した id は飛ばす。いなければ undefined
//     例: firstAdult([2, 9, 4, 1]) → "田中" で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
// ユーザーの取得には定義済みの fetchUser を使ってください。
// 失敗は try・catch で受け止めてください。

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

export async function firstAdult(
  ids: readonly number[],
  load: typeof fetchUser = fetchUser,
): Promise<string | undefined> {
  for (const id of ids) {
    try {
      const user = await load(id);
      if (user.age >= 20) {
        return user.name;
      }
    } catch {
      // いない id は飛ばす
    }
  }
  return undefined;
}

export async function firstPerGroup(
  groups: readonly (readonly number[])[],
  load: typeof fetchUser,
): Promise<(string | undefined)[]> {
  return await Promise.all(groups.map((ids) => firstAdult(ids, load)));
}

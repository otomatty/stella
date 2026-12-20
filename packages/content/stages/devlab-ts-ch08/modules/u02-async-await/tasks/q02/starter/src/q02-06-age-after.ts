// 問6 取得して、years 年後の年齢を返す
//     例: ageAfter(2, 5) → 24 で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
// ユーザーの取得には定義済みの fetchUser を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function adultAfter(id: number, years: number): Promise<boolean>
// ageAfter を待って20歳以上になるか判定します。
// 例 adultAfter(2,1) → true で解決
// ageAfter は async function で宣言してください。
//
// 復習 問3、問5、08章Q01問5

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

export function ageAfter() {}

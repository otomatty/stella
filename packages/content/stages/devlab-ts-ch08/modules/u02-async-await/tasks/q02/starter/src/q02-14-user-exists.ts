// 問14 取得できれば true、失敗したら false を返す
//     例: userExists(9) → false で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
// ユーザーの取得には定義済みの fetchUser を使ってください。
// 失敗は try・catch で受け止めてください。
//
// 追加する関数も同じファイルから export します。
// async function existing(ids: readonly number[]): Promise<number[]>
// userExists で存在するか1人ずつ順に調べ、存在する ID を重複なく初出順に返します。
// 例　existing([2,9,1,2]) → [2,1] で解決
// userExists は async function で宣言してください。
//
// 復習　問9、問10、問13、08章Q01問10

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

export function userExists() {}

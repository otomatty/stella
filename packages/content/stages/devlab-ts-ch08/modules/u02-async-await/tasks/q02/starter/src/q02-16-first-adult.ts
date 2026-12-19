// 問16 ids のユーザーを順番に取得し、最初に見つかった20歳以上の人の名前を返す。失敗した id は飛ばす。
// いなければ undefined
//     例: firstAdult([2, 9, 4, 1]) → "田中" で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
// 最後の引数に load: typeof fetchUser = fetchUser を追加し、取得には load を使います。
// 省略時は定義済みの fetchUser が使われます。
// 失敗は try・catch で受け止めてください。
// 取得は指定した順で、最初に条件を満たした後は次を取得しません。
//
// 追加する関数も同じファイルから export します。
// async function firstPerGroup(groups: readonly (readonly number[])[],
// load: typeof fetchUser): Promise<(string | undefined)[]>
// グループごとに firstAdult を使い、各グループの検索は同時に開始します。
// グループ内は順番を守り、該当なしの位置も残します。
// firstAdult は async function で宣言してください。
//
// 復習　問11、問13、問15、07章Q07問18、08章Q01問20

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

export function firstAdult() {}

// 問4 ids のユーザーを同時に取得し、名前の配列を返す（ids の順）。1人でも失敗したら、その失敗を投げる
//     例: namesOf([3, 1]) → ["鈴木", "山田"] で解決する
// async と await を使ってください。
// 最後の引数に load: typeof getUser = getUser を追加し、取得には load を使います。
// 省略時は定義済みの getUser が使われます。
// 同時に始めた取得は Promise.all で待ってください。
// 取得は指定した順に1人1回始めます。同じ ID が複数回あればその回数だけ取得します。
// namesOf は async function で宣言してください。
//
// 復習　問1、問3、08章Q01問13、08章Q02問10

export type User = { id: number; name: string };

const USERS: User[] = [
  { id: 1, name: "山田" },
  { id: 2, name: "佐藤" },
  { id: 3, name: "鈴木" },
  { id: 4, name: "田中" },
];

// id のユーザーを取得する。いなければ失敗する
export function getUser(id: number): Promise<User> {
  const user = USERS.find((u) => u.id === id);
  return user === undefined
    ? Promise.reject(new Error(`ユーザー ${id} はいません`))
    : Promise.resolve(user);
}

export function namesOf() {}

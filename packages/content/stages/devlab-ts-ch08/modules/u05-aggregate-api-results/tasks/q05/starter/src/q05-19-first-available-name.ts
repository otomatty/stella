// 問19 ids のユーザーを順番に1人ずつ取得し、
// 最初に取得できた人の名前を返す（取得できたら後ろは取得しない）。だれも取得できなければ undefined
//     例: firstAvailableName([9, 8, 2, 1]) → "佐藤" で解決する
// async と await を使ってください。
// 最後の引数に load: typeof getUser = getUser を追加し、取得には load を使います。
// 省略時は定義済みの getUser が使われます。
// 取得は指定した順で、最初に条件を満たした後は次を取得しません。
//
// 追加する関数も同じファイルから export します。
// async function firstNames(groups: readonly (readonly number[])[],
// load: typeof getUser): Promise<{ names: string[]; empty: number[] }>
// 各組では firstAvailableName で最初の成功まで1人ずつ、組どうしは同時に取得します。
// 成功した名前をグループ順に並べ、取得できなかった組は0始まりの位置を記録します。空の名前も成功です。
// firstAvailableName は async function で宣言してください。
//
// 復習　問4、問13、問18、08章Q01問20、08章Q02問16、08章Q03問19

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

export function firstAvailableName() {}

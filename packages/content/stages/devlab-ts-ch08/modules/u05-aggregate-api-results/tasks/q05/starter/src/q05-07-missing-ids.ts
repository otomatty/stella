// 問7 ids のユーザーを同時に取得し、取得できなかった id の配列を返す（ids の順）
//     例: missingIds([1, 9, 2, 8]) → [9, 8] で解決する
// async と await を使ってください。
// 最後の引数に load: typeof getUser = getUser を追加し、取得には load を使います。
// 省略時は定義済みの getUser が使われます。
// 同時に始めた取得は Promise.allSettled で待ってください。
// 取得は指定した順に1人1回始めます。同じ ID が複数回あればその回数だけ取得します。
// missingIds は async function で宣言してください。
//
// 復習　問2、問6、08章Q01問19、08章Q04問16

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

export function missingIds() {}

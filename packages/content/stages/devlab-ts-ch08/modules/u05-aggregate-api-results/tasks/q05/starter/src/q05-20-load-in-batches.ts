// 問20 ids を size 人ずつに区切り、区切りの中は同時に、区切りどうしは順番に取得して、
// 名前の配列を返す（ids の順）。size が1未満なら Error
//     例: loadInBatches([1, 2, 3, 4], 3) → [1, 2, 3] を同時に取得してから [4] を取得し、
//   ["山田", "佐藤", "鈴木", "田中"] で解決する
// async と await を使ってください。
// 最後の引数に load: typeof getUser = getUser を追加し、取得には load を使います。
// 省略時は定義済みの getUser が使われます。
// 同時に始めた取得は Promise.all で待ってください。
// 取得は指定した順に1人1回始めます。同じ ID が複数回あればその回数だけ取得します。
// size は1以上の整数に限ります。違う場合は取得を始めず Error にします。
// 取得が失敗したら同じ理由をそのまま投げ、次の組の取得は始めません。
//
// 追加する関数も同じファイルから export します。
// async function loadRetried(ids: readonly number[], size: number, load: typeof getUser,
// retryable: (error: unknown) => boolean): Promise<string[]>
// loadInBatches に渡す取得処理で、失敗した人だけを retryable が真なら1回だけ再試行します。
// 同じ組の処理中に再試行し、次の組はその再試行を含めて成功したら始めます。
// async function getHttpUser(id: number): Promise<User>
// loadRetried の load に渡せる取得処理を作ります。https://api.example.com/users/7/name の
// 7 の部分に id を入れ、fetch で取得します。ok が真なら本文を文字列として読み、
// { id, name: 本文 } を返します。空の本文もそのまま使います。ok が偽なら "HTTP 503" の形の
// Error を投げます。通信の失敗は同じ理由で投げてください。再試行は loadRetried に任せます。
// テストは通信を置き換えて、失敗した ID だけが再取得されるかを確かめます。
// loadInBatches は async function で宣言してください。
//
// 復習　問13、問18、問19、08章Q01問13、08章Q02問20、08章Q03問19、08章Q04問7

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

export function loadInBatches() {}

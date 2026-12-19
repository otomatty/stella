// 問8 ユーザーと投稿を同時に取得し、"山田（投稿 3件）" の形の文字列を返す
//     例: userSummary(1) → "山田（投稿 3件）" で解決する
// async と await を使ってください。
// ユーザーと投稿の取得には定義済みの getUser と getPosts を使ってください。
// 同時に始めた取得は Promise.all で待ってください。

export type User = { id: number; name: string };

export type Post = { id: number; userId: number; title: string };

const USERS: User[] = [
  { id: 1, name: "山田" },
  { id: 2, name: "佐藤" },
  { id: 3, name: "鈴木" },
  { id: 4, name: "田中" },
];

const POSTS: Post[] = [
  { id: 10, userId: 1, title: "TypeScript を始めました" },
  { id: 11, userId: 1, title: "型注釈のこつ" },
  { id: 12, userId: 2, title: "非同期処理のまとめ" },
  { id: 13, userId: 1, title: "ジェネリクスに挑戦" },
];

// id のユーザーを取得する。いなければ失敗する
export function getUser(id: number): Promise<User> {
  const user = USERS.find((u) => u.id === id);
  return user === undefined
    ? Promise.reject(new Error(`ユーザー ${id} はいません`))
    : Promise.resolve(user);
}

// ユーザーの投稿を取得する。userId が 3 なら失敗する
export function getPosts(userId: number): Promise<Post[]> {
  return userId === 3
    ? Promise.reject(new Error("投稿を取得できません"))
    : Promise.resolve(POSTS.filter((p) => p.userId === userId));
}

export async function userSummary(id: number): Promise<string> {
  const [user, posts] = await Promise.all([getUser(id), getPosts(id)]);
  return `${user.name}（投稿 ${posts.length}件）`;
}

export async function summaries(ids: readonly number[]): Promise<string[]> {
  const records = await Promise.allSettled(ids.map((id) => userSummary(id)));
  return records.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
}

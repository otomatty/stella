// 問2 ユーザーの投稿の数を返す
//     例: postCount(1) → 3 で解決する
// async と await を使ってください。
// 投稿の取得には定義済みの getPosts を使ってください。
// postCount は async function で宣言してください。
//
// 復習 問1、08章Q01問6、08章Q02問1

export type Post = { id: number; userId: number; title: string };

const POSTS: Post[] = [
  { id: 10, userId: 1, title: "TypeScript を始めました" },
  { id: 11, userId: 1, title: "型注釈のこつ" },
  { id: 12, userId: 2, title: "非同期処理のまとめ" },
  { id: 13, userId: 1, title: "ジェネリクスに挑戦" },
];

// ユーザーの投稿を取得する。userId が 3 なら失敗する
export function getPosts(userId: number): Promise<Post[]> {
  return userId === 3
    ? Promise.reject(new Error("投稿を取得できません"))
    : Promise.resolve(POSTS.filter((p) => p.userId === userId));
}

export function postCount() {}

// 問11 ユーザーの投稿のうち、id がいちばん大きいもののタイトルを返す。投稿がなければ undefined
//     例: latestPostTitle(1) → "ジェネリクスに挑戦" で解決する
// async と await を使ってください。
// 投稿の取得には定義済みの getPosts を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function latestFor(ids: readonly number[]): Promise<(string | null | undefined)[]>
// latestPostTitle で各人の取得を同時に始めます。投稿がなければ undefined、取得失敗なら null とし、
// 全員分を入力順に返します。
// 例　latestFor([3,4,2,1]) → [null,undefined,"非同期処理のまとめ","ジェネリクスに挑戦"] で解決
// latestPostTitle は async function で宣言してください。
//
// 復習　問3、問6、問7、07章Q07問8、08章Q02問11、08章Q04問16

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

export function latestPostTitle() {}

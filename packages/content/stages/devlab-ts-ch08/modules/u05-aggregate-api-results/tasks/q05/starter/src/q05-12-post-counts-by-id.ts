// 問12 ids の投稿を同時に取得し、{ id: 投稿の数 } のオブジェクト（Record<number, number>）を返す。
// 取得に失敗した id は入れない
//     例: postCountsById([1, 2, 3]) → { 1: 3, 2: 1 } で解決する
// async と await を使ってください。
// 投稿の取得には定義済みの getPosts を使ってください。
// 同時に始めた取得は Promise.allSettled で待ってください。
//
// 追加する関数も同じファイルから export します。
// async function postTotals(ids: readonly number[]): Promise<{ total: number; failed: number[] }>
// postCountsById を使い、同じ ID は初回だけ集計します。取得失敗した ID は順に failed に記録します。
// 投稿が0件の人も成功です。
// 例 postTotals([4,3,2,1,3,1]) → {total:4,failed:[3]} で解決
// この問では投稿だけを取得し、ユーザーの存在は確認しません。
// postCountsById は async function で宣言してください。
//
// 復習 問7、問10、問11、07章Q05問17、08章Q01問17、08章Q04問16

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

export function postCountsById() {}

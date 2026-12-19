// 問17 ids の投稿を同時に取得し、タイトルに keyword を含む投稿のタイトルの配列を返す。
// 投稿の取得に失敗した人は飛ばす
//     例: searchPosts([1, 2, 3], "型") → ["型注釈のこつ"] で解決する
// async と await を使ってください。
// 投稿の取得には定義済みの getPosts を使ってください。
// 同時に始めた取得は Promise.allSettled で待ってください。
//
// 追加する関数も同じファイルから export します。
// async function matchingTitles(ids: readonly number[], words: readonly string[]): Promise<string[]>
// 前後の空白を除いて空でないキーワードを1回ずつ searchPosts で同時に検索します。
// キーワードの順に結果をつなぎ、タイトルの重複は初出だけ残します。
// 例　matchingTitles([2,1,3],[" 型 ","","の","型"]) → ["型注釈のこつ","非同期処理のまとめ"] で解決
// searchPosts は async function で宣言してください。
//
// 復習　問10、問12、問16、08章Q01問18、08章Q02問10、08章Q03問11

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

export function searchPosts() {}

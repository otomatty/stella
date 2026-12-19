// 問9 投稿のコメントの数を返す
//     例: commentCount(10) → 2 で解決する
// async と await を使ってください。
// コメントの取得には定義済みの getComments を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function popularPosts(ids: readonly number[], minimum: number): Promise<{ id: number; count: number }[]>
// 各投稿のコメント数を commentCount で調べ、minimum 件以上の投稿だけを入力順に並べます。
// 同じIDが複数あれば、見つかった回数だけ結果に残します。minimum は0以上の整数です。
// 例　popularPosts([12,11,10,12],1) → [{id:12,count:1},{id:10,count:2},{id:12,count:1}] で解決
// commentCount は async function で宣言してください。
//
// 復習　問2、問3、08章Q02問6

export type Comment = { postId: number; text: string };

const COMMENTS: Comment[] = [
  { postId: 10, text: "いいですね" },
  { postId: 10, text: "参考になりました" },
  { postId: 12, text: "わかりやすい" },
  { postId: 13, text: "難しそう" },
];

// 投稿のコメントを取得する
export function getComments(postId: number): Promise<Comment[]> {
  return Promise.resolve(COMMENTS.filter((c) => c.postId === postId));
}

export function commentCount() {}

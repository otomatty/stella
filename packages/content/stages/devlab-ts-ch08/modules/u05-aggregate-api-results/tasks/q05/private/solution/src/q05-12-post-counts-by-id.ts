// 問12 ids の投稿を同時に取得し、{ id: 投稿の数 } のオブジェクト（Record<number, number>）を返す。取得に失敗した id は入れない
//     例: postCountsById([1, 2, 3]) → { 1: 3, 2: 1 } で解決する
// async と await を使ってください。
// 投稿の取得には定義済みの getPosts を使ってください。
// 同時に始めた取得は Promise.allSettled で待ってください。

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

export async function postCountsById(ids: readonly number[]): Promise<Record<number, number>> {
  const results = await Promise.allSettled(ids.map((id) => getPosts(id)));
  const counts: Record<number, number> = {};
  results.forEach((result, i) => {
    const id = ids[i];
    if (result.status === "fulfilled" && id !== undefined) {
      counts[id] = result.value.length;
    }
  });
  return counts;
}

export async function postTotals(
  ids: readonly number[],
): Promise<{ total: number; failed: number[] }> {
  const unique = ids.filter((id, i) => ids.indexOf(id) === i);
  const counts = await postCountsById(unique);
  const failed: number[] = [];
  let total = 0;
  for (const id of unique) {
    const value = counts[id];
    if (value === undefined) {
      failed.push(id);
    } else {
      total += value;
    }
  }
  return { total, failed };
}

// 問題
// fetch を使って、ユーザーと投稿のAPI（API_URL）を呼ぶ関数を書いてください。async と await を使うこと。
// テストでは fetch を差し替えて、本物の通信はしません。
// res.json() の戻り値は any なので、そのまま使わずに unknown の変数に入れ、型ガード関数で確かめてから使うこと。
//
// 1. getJson(url)
//    url を fetch する。res.ok が false なら `HTTP 404` の形（数字はステータスコード）の Error を投げる。
//    ok なら res.json() の結果を返す。戻り値の型は Promise<unknown>
//
// 2. isUser(value)
//    value が { id: number; name: string } の形なら true。戻り値の型は value is User
//
// 3. getUser(id)
//    getJson で `${API_URL}/users/${id}` を取得し、User の形なら返す。違えば "ユーザーの形が違います" の Error を投げる
//
// 4. searchUsers(keyword)
//    `${API_URL}/users?q=キーワード` を取得し、User の配列を返す。
//    キーワードは encodeURIComponent で変換する。配列でない、または User でない要素があれば "ユーザーの形が違います" の Error
//
// 5. createPost(post)
//    `${API_URL}/posts` に POST する。fetch の2つ目の引数に次を渡す
//      method: "POST"
//      headers: { "Content-Type": "application/json" }
//      body: JSON.stringify(post)
//    res.ok が false なら `HTTP 400` の形の Error を投げる。ok なら作られた投稿の id（レスポンスの { id: number } の id）を返す。
//    レスポンスに数値の id がなければ "投稿の形が違います" の Error を投げる

export const API_URL = "https://api.example.com";

export type User = { id: number; name: string };
export type NewPost = { userId: number; title: string };

export async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data: unknown = await res.json();
  return data;
}

export function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

export async function getUser(id: number): Promise<User> {
  const data = await getJson(`${API_URL}/users/${id}`);
  if (!isUser(data)) {
    throw new Error("ユーザーの形が違います");
  }
  return data;
}

export async function searchUsers(keyword: string): Promise<User[]> {
  const data = await getJson(`${API_URL}/users?q=${encodeURIComponent(keyword)}`);
  if (!Array.isArray(data)) {
    throw new Error("ユーザーの形が違います");
  }
  const items: readonly unknown[] = data;
  const users = items.filter(isUser);
  if (users.length !== items.length) {
    throw new Error("ユーザーの形が違います");
  }
  return users;
}

export async function createPost(post: NewPost): Promise<number> {
  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data: unknown = await res.json();
  if (typeof data !== "object" || data === null || !("id" in data) || typeof data.id !== "number") {
    throw new Error("投稿の形が違います");
  }
  return data.id;
}

export async function publishFor(
  keyword: string,
  title: string,
): Promise<{ created: number[]; failedUsers: number[] }> {
  const users = await searchUsers(keyword);
  const seen: number[] = [];
  const created: number[] = [];
  const failedUsers: number[] = [];
  for (const { id } of users) {
    if (seen.includes(id)) {
      continue;
    }
    seen.push(id);
    try {
      created.push(await createPost({ userId: id, title }));
    } catch {
      failedUsers.push(id);
    }
  }
  return { created, failedUsers };
}

// 問17 url を、ヘッダー Authorization: "Bearer トークン" を付けて取得し、本文の文字列を返す（2つ目の引数は { headers: { Authorization: … } } だけ）
//     例: getWithToken(url, "abc") → ヘッダー Authorization: "Bearer abc" を付けて取得する
// fetch と async・await を使ってください。

export const API = "https://api.example.com";

export async function getWithToken(url: string, token: string): Promise<string> {
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return await res.text();
}

export async function firstReadable(
  urls: readonly string[],
  token: string,
): Promise<string | undefined> {
  const value = token.trim();
  if (value === "") {
    return undefined;
  }
  for (const url of urls) {
    try {
      return await getWithToken(url, value);
    } catch {
      continue;
    }
  }
  return undefined;
}

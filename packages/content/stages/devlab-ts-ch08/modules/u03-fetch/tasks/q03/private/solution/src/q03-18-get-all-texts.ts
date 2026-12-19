// 問18 urls をすべて同時に取得し（Promise.all）、本文の文字列の配列を返す
//     例: getAllTexts([url1, url2]) → ["a", "b"] で解決する
// fetch と async・await を使ってください。

export const API = "https://api.example.com";

export async function getAllTexts(urls: readonly string[]): Promise<string[]> {
  const responses = await Promise.all(urls.map((url) => fetch(url)));
  for (const res of responses) {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
  }
  return await Promise.all(responses.map((res) => res.text()));
}

export async function textRows(
  urls: readonly string[],
  accept: (s: string) => boolean,
): Promise<{ url: string; text: string }[]> {
  const texts = await getAllTexts(urls);
  const rows: { url: string; text: string }[] = [];
  for (const [i, url] of urls.entries()) {
    const text = texts[i]?.trim() ?? "";
    if (accept(text)) {
      rows.push({ url, text });
    }
  }
  return rows;
}

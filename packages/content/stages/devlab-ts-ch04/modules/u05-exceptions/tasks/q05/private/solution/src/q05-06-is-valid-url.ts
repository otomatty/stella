// 問6 URL として読めれば true（new URL(text) を try-catch で囲む）
//     例: isValidUrl("https://example.com") → true
// 引数と戻り値に型注釈を付けます。
export function isValidUrl(text: string): boolean {
  try {
    new URL(text);
    return true;
  } catch {
    return false;
  }
}

export function selectUrl(
  text: string,
  fallback: string,
): { ok: true; url: string } | { ok: false } {
  for (const value of [text, fallback]) {
    const url = value.trim();
    if (isValidUrl(url)) {
      return { ok: true, url };
    }
  }
  return { ok: false };
}

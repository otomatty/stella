// 問18 path と、省略できる query。「/path?query」、query がなければ「/path」
//     例: buildUrl("/search", "q=ts") → "/search?q=ts"
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。

export function buildUrl(path: string, query?: string): string {
  return query === undefined ? path : `${path}?${query}`;
}

export function searchPath(path: string, word?: string, page?: number): string {
  const parts: string[] = [];
  const value = word?.trim() ?? "";
  if (value !== "") {
    parts.push(`q=${encodeURIComponent(value)}`);
  }
  if (page !== undefined) {
    parts.push(`page=${page}`);
  }
  return buildUrl(path, parts.length === 0 ? undefined : parts.join("&"));
}

// 問11 "a=1&b=2" を { a: "1", b: "2" } にする。空の文字列なら {}。「=」のない部分は値を空の文字列にする
//     例: parseQuery("a=1&b=2") → { a: "1", b: "2" }
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
export function parseQuery(text: string): { [key: string]: string } {
  const entries: [string, string][] = [];
  if (text === "") {
    return Object.fromEntries(entries);
  }
  for (const pair of text.split("&")) {
    const index = pair.indexOf("=");
    if (index === -1) {
      entries.push([pair, ""]);
    } else {
      entries.push([pair.slice(0, index), pair.slice(index + 1)]);
    }
  }
  return Object.fromEntries(entries);
}

export function pageOf(text: string): number {
  const page = parseQuery(text).page;
  if (page === undefined) {
    return 1;
  }
  const value = Number(page);
  if (!/^\d+$/.test(page) || value < 1 || value > 100) {
    throw new RangeError("ページの範囲外です");
  }
  return value;
}

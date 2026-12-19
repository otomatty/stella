// 問10 【関数式】文字列を「"」で囲む
//     例: quote("abc") → "\"abc\""
// 引数と戻り値には型注釈を付けてください。
// 用意された関数式の形のまま、引数・型・中身を書き足してください。

export const quote = function (text: string): string {
  return `"${text}"`;
};

export const quotedWords = function (words: readonly string[]): string {
  return words
    .map((w) => w.trim())
    .filter((w) => w !== "")
    .map(quote)
    .join(",");
};

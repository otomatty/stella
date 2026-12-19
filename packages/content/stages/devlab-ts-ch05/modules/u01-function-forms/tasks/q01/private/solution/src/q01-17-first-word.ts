// 問17 【アロー関数】半角スペースで区切った最初の単語を返す
//     例: firstWord("hello world") → "hello"
// 引数と戻り値には型注釈を付けてください。
// 用意されたアロー関数の形のまま、引数・型・中身を書き足してください。
// 中身が1つの式なら、(n: number): number => n * 2 のように { } と return を省略できます。

export const firstWord = (text: string): string => text.split(" ")[0] ?? "";

export const heads = (lines: readonly string[]): string[] => {
  const result: string[] = [];
  for (const line of lines) {
    const word = firstWord(line.trim()).toLowerCase();
    if (word !== "" && !result.includes(word)) {
      result.push(word);
    }
  }
  return result;
};

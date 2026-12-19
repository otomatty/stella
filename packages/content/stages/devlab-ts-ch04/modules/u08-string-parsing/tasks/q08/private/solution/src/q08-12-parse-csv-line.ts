// 問12 "a, b ,c" を、「,」で分けて前後の空白を取り除いた配列にする
//     例: parseCsvLine("a, b ,c") → ["a", "b", "c"]
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
export function parseCsvLine(text: string): string[] {
  return text.split(",").map((part) => part.trim());
}

export function csvTotal(text: string): number {
  let sum = 0;
  for (const [i, value] of parseCsvLine(text).entries()) {
    const n = Number(value);
    if (value === "" || !Number.isFinite(n)) {
      throw new Error(`${i + 1}列目`);
    }
    sum += n;
  }
  return sum;
}

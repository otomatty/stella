// 問20 text を separator で分けた配列を返す。separator を省略したら ","
//     例: splitBy("a,b,c") → ["a", "b", "c"]
// 省略時の値は、引数に times = 2 のように書いてください。
// 必須の引数と戻り値には型注釈を付けてください。

export function splitBy(text: string, separator = ","): string[] {
  return text.split(separator);
}

export function cleanList(text: string, input = ",", output = " / ", max = 5): string {
  const items: string[] = [];
  for (const part of splitBy(text, input)) {
    const word = part.trim();
    if (word !== "" && !items.includes(word)) {
      items.push(word);
    }
  }
  return items.slice(0, max).join(output);
}

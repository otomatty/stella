// 問14 文字列が Fruit のどれかなら、それを返す。違えば "果物ではありません: <text>" の Error を投げる
//     例: toFruit("apple") → "apple"
// 引数と戻り値に型注釈を付けます。
export type Fruit = "apple" | "banana" | "cherry";

export function toFruit(text: string): Fruit {
  if (text === "apple" || text === "banana" || text === "cherry") {
    return text;
  }
  throw new Error(`果物ではありません: ${text}`);
}

export function fruitList(values: readonly string[]): Fruit[] {
  const result: Fruit[] = [];
  for (const text of values) {
    try {
      result.push(toFruit(text.trim().toLowerCase()));
    } catch {
      continue;
    }
  }
  return result;
}

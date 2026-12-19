// 問16 apple は "🍎"、banana は "🍌"、cherry は "🍒" を返す
//     例: fruitEmoji("cherry") → "🍒"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Fruit = "apple" | "banana" | "cherry";

export function fruitEmoji(fruit: Fruit): "🍎" | "🍌" | "🍒" {
  switch (fruit) {
    case "apple":
      return "🍎";
    case "banana":
      return "🍌";
    case "cherry":
      return "🍒";
    default:
      return assertNever(fruit);
  }
}

export function fruitLabels(items: readonly unknown[]): string[] {
  return items.map((x) => {
    if (typeof x !== "string") {
      return "?";
    }
    const value = x.trim().toLowerCase();
    if (value === "apple" || value === "banana" || value === "cherry") {
      return fruitEmoji(value);
    }
    return "?";
  });
}

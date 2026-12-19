// 問題
// 飲み物のサイズを扱う関数を書いてください。
//
// 1. 型 Size を、"S"、"M"、"L" のどれかだけを表す型として定義して export する
//
// 2. priceOf(size)
//    S は 300、M は 400、L は 500 を返す
//
// 3. parseSize(text)
//    前後の空白を取り除いて大文字にし、"S"、"M"、"L" のどれかなら、その Size を返す。
//    どれでもなければ undefined を返す。引数は string、戻り値は Size | undefined
//    例: parseSize(" m ") → "M"、parseSize("XL") → undefined
//
// 4. upsize(size)
//    1つ大きいサイズを返す。L は L のまま

export type Size = "S" | "M" | "L";

export function priceOf(size: Size): number {
  if (size === "S") {
    return 300;
  }
  if (size === "M") {
    return 400;
  }
  return 500;
}

export function parseSize(text: string): Size | undefined {
  const upper = text.trim().toUpperCase();
  if (upper === "S" || upper === "M" || upper === "L") {
    return upper;
  }
  return undefined;
}

export function upsize(size: Size): Size {
  if (size === "S") {
    return "M";
  }
  return "L";
}

export function drinkTotal(
  orders: readonly { size: string; count: number; upgrade?: boolean }[],
): number | "注文エラー" {
  let total = 0;
  for (const { size, count, upgrade } of orders) {
    const parsed = parseSize(size);
    if (parsed === undefined || count <= 0 || !Number.isInteger(count)) {
      return "注文エラー";
    }
    total += priceOf(upgrade === true ? upsize(parsed) : parsed) * count;
  }
  return total;
}

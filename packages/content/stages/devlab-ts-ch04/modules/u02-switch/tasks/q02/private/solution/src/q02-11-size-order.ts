// 問11 サイズ "S"、"M"、"L"、"XL" を 1、2、3、4 にする
//     例: sizeOrder("L") → 3
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
export function sizeOrder(size: "S" | "M" | "L" | "XL"): number {
  switch (size) {
    case "S":
      return 1;
    case "M":
      return 2;
    case "L":
      return 3;
    case "XL":
      return 4;
  }
}

export function sizeChange(
  before: "S" | "M" | "L" | "XL",
  after: "S" | "M" | "L" | "XL",
): "拡大" | "縮小" | "同じ" {
  const diff = sizeOrder(after) - sizeOrder(before);
  if (diff === 0) {
    return "同じ";
  }
  return diff > 0 ? "拡大" : "縮小";
}

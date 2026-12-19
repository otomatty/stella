// 問10 空でない部品だけを「/」でつなぐ
//     例: pathOf("users", "", "42") → "users/42"
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。

export function pathOf(...parts: string[]): string {
  return parts.filter((part) => part !== "").join("/");
}

export function assetPath(root: string, ...parts: string[]): string {
  const clean = [root, ...parts].map((s) => s.trim());
  return `/${pathOf(...clean)}`;
}

// 問19 { first, last } と、省略できる separator（デフォルト引数で " "）。「姓 + separator + 名」
//     例: nameWith({ first: "太郎", last: "山田" }, "・") → "山田・太郎"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。

export function nameWith(
  { first, last }: { first: string; last: string },
  separator = " ",
): string {
  return `${last}${separator}${first}`;
}

export function memberCard({
  first,
  last,
  separator = " ",
  role,
}: {
  first: string;
  last: string;
  separator?: string;
  role?: string;
}): string {
  const name = nameWith({ first: first.trim(), last: last.trim() }, separator);
  return role === undefined ? name : `[${role}] ${name}`;
}

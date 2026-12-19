// 問14 { pref, city, line } をつなぐ。line を省略したら付けない
//     例: addressText({ pref: "東京都", city: "渋谷区" }) → "東京都渋谷区"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。

export function addressText({
  pref,
  city,
  line = "",
}: {
  pref: string;
  city: string;
  line?: string;
}): string {
  return `${pref}${city}${line}`;
}

export function mailLabel(
  { name, address }: { name: string; address: { pref: string; city: string; line?: string } },
  honorific?: string,
): string {
  return `${addressText(address)}\n${name.trim()}${honorific ?? "様"}`;
}

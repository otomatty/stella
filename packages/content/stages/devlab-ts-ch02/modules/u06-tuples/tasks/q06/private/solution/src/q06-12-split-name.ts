// 問12 「姓 名」の文字列を [姓, 名] に分ける。スペースがなければ名は空の文字列
//     例: splitName("山田 太郎") → ["山田", "太郎"]
// 引数と戻り値には型注釈を付けます。
export function splitName(fullName: string): [string, string] {
  const [last = "", first = ""] = fullName.split(" ");
  return [last, first];
}

export function nameParts(fullName: string): [string, string, boolean] {
  const [last, first] = splitName(fullName.trim());
  return [first, last, last !== "" && first !== ""];
}

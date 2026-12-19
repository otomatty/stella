// 問10 半角スペースをすべて「_」に置き換える
//     例: snakeSpaces("a b c") → "a_b_c"
// 戻り値には型注釈を付けてください。
// replaceAll が使えます。
export function snakeSpaces(text: string): string {
  return text.replaceAll(" ", "_");
}

export function keyFromName(name: string): string {
  return snakeSpaces(name.trim().toLowerCase());
}

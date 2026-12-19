// 問19 index 番目（0から数える）の文字を返す。範囲外なら空の文字列（charAt を使う）
//     例: charAtOrEmpty("abc", 1) → "b"
// 戻り値には型注釈を付けてください。
export function charAtOrEmpty(text: string, index: number): string {
  return text.charAt(index);
}

export function maskedId(text: string): string {
  const id = text.trim();
  if (id.length < 3) {
    return "短すぎます";
  }
  return `${charAtOrEmpty(id, 0)}${"*".repeat(id.length - 2)}${charAtOrEmpty(id, id.length - 1)}`;
}

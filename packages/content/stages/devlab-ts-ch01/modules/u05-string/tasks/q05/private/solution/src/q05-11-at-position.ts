// 問11 「@」が何文字目（0から数える）にあるかを返す。なければ -1
//     例: atPosition("taro@example.com") → 4
// 戻り値には型注釈を付けてください。
// indexOf が使えます。
export function atPosition(email: string): number {
  return email.indexOf("@");
}

export function mailUser(email: string): string {
  const text = email.trim();
  const at = atPosition(text);
  if (at < 1 || at === text.length - 1 || at !== text.lastIndexOf("@")) {
    return "";
  }
  return text.slice(0, at).toLowerCase();
}

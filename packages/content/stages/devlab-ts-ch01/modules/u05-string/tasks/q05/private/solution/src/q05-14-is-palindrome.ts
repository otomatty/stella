// 問14 前から読んでも後ろから読んでも同じなら true を返す
//     例: isPalindrome("level") → true
// 戻り値には型注釈を付けてください。
// 逆順の文字列を組み立てる場合は、テンプレートリテラルを使ってください。
export function isPalindrome(text: string): boolean {
  let reversed = "";
  for (const c of text) {
    reversed = `${c}${reversed}`;
  }
  return text === reversed;
}

export function isPhrasePalindrome(text: string): boolean {
  const phrase = text.trim().toLowerCase().replaceAll(" ", "");
  return phrase !== "" && isPalindrome(phrase);
}

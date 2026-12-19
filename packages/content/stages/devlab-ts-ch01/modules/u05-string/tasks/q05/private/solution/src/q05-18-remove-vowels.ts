// 問18 英字の母音（a, e, i, o, u）を取り除く（replaceAll を5回使うか、正規表現 /[aeiou]/g と replace）
//     例: removeVowels("typescript") → "typscrpt"
// 戻り値には型注釈を付けてください。
export function removeVowels(text: string): string {
  return text.replace(/[aeiou]/g, "");
}

export function shortCode(word: string): string {
  const rest = removeVowels(word.trim().toLowerCase());
  return rest === "" ? "---" : rest.slice(0, 3).toUpperCase();
}

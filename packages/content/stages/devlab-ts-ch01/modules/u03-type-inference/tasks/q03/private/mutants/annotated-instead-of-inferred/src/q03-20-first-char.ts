// 問20 text[0] で最初の文字を取り出して返す（戻り値は string | undefined に推論される。空の文字列では undefined になる）
//     例: firstChar("abc") → "a"
// 戻り値の型は推論に任せてください。
export function firstChar(text: string): string | undefined {
  return text[0];
}

export function passBadge(name: string, score: number) {
  const c = firstChar(name);
  if (c === undefined || score < 0 || score > 100) {
    return undefined;
  }
  const label = score >= 60 ? "合格" : "不合格";
  return `${c.toUpperCase()}（${score}点・${label}）`;
}

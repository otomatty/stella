// 問15 文字数を返す
//     例: charCount("TypeScript") → 10
// 戻り値の型は推論に任せてください。
export function charCount(text: string) {
  return text.length;
}

export function room(text: string, limit: number) {
  const remaining = limit - charCount(text);
  return remaining < 0 ? undefined : remaining;
}

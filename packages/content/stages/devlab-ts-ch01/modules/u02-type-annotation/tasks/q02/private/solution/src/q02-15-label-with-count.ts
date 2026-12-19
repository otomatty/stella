// 問15 ラベルの後ろに件数を「（◯件）」の形で付ける
//     例: labelWithCount("メッセージ", 3) → "メッセージ（3件）"
// 戻り値には型注釈を付けてください。
export function labelWithCount(label: string, count: number): string {
  return `${label}（${count}件）`;
}

export function remainingLabel(label: string, total: number, done: number): string {
  const left = total - done;
  const text = labelWithCount(label, left > 0 ? left : 0);
  return left > 0 ? text : `${text}・完了`;
}

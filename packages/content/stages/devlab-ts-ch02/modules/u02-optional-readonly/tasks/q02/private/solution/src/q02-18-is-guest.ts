// 問18 { name, memberId? } に memberId がなければ true（ゲスト）
//     例: isGuest({ name: "山田" }) → true
// 引数と戻り値には型注釈を付けます。
// 値が省略されたかどうかは undefined と比較して確かめます。
export function isGuest(user: { name: string; memberId?: number }): boolean {
  return user.memberId === undefined;
}

export function access(user: {
  name: string;
  readonly memberId?: number;
  enabled?: boolean;
}): "ゲスト" | "会員" | "停止" {
  if (user.name.trim() === "" || user.enabled === false) {
    return "停止";
  }
  return isGuest(user) ? "ゲスト" : "会員";
}

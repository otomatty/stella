// 問3 定数 ROLES を ["admin", "editor", "viewer"] として宣言する
// 定数の宣言に as const を付ける。

export const ROLES = ["admin", "editor", "viewer"] as const;

export function canEdit(role: "admin" | "editor" | "viewer"): boolean {
  return role === ROLES[0] || role === ROLES[1];
}

/** グループのメンバーを外す操作の選択まわりの純関数。 */

/** API の上限 (追加と削除で合計 100 件)。 */
export const MEMBER_CHANGE_LIMIT = 100;

/** 管理者のメンバーは外す対象にしない。外せるメンバーの ID を順に返す。 */
export function removableMemberIds(members: { id: string; role: string }[]): string[] {
  return members.filter((member) => member.role !== "admin").map((member) => member.id);
}

/** 「すべて選ぶ」の押下後の選択。全員選択済みなら解除、それ以外は先頭 limit 人を選ぶ。 */
export function toggleSelectAll(
  selected: string[],
  removable: string[],
  limit = MEMBER_CHANGE_LIMIT,
): string[] {
  const target = removable.slice(0, limit);
  if (target.length > 0 && target.every((id) => selected.includes(id))) return [];
  return target;
}

/** 「すべて選ぶ」チェックボックスの状態。 */
export function selectAllState(selected: string[], removable: string[]): "none" | "some" | "all" {
  const count = removable.filter((id) => selected.includes(id)).length;
  if (count === 0) return "none";
  return count === removable.length ? "all" : "some";
}

/** 確認ダイアログに並べる表示名。max 人を超えた分は rest にまとめる。 */
export function summarizeNames(names: string[], max = 5): { shown: string[]; rest: number } {
  return { shown: names.slice(0, max), rest: Math.max(0, names.length - max) };
}

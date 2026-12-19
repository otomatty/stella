// 問19 ROLE_LABELS からラベルを返す。引数の型は keyof typeof ROLE_LABELS
//     例: roleLabel("admin") → "管理者"
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。

export const ROLE_LABELS = { admin: "管理者", member: "一般" } as const;

export function roleLabel(role: keyof typeof ROLE_LABELS): string {
  return ROLE_LABELS[role];
}

export function groupRoles(
  people: readonly { name: string; role: keyof typeof ROLE_LABELS }[],
  filter: (role: keyof typeof ROLE_LABELS) => boolean,
): string[] {
  const roles: (keyof typeof ROLE_LABELS)[] = [];
  const selected = people.filter((p) => filter(p.role));
  for (const p of selected) {
    if (!roles.includes(p.role)) {
      roles.push(p.role);
    }
  }
  return roles.map(
    (role) =>
      `${roleLabel(role)}: ${selected
        .filter((p) => p.role === role)
        .map((p) => p.name)
        .join("、")}`,
  );
}

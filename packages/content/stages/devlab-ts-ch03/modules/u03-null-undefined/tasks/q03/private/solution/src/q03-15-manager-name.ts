// 問15 { manager: { name } | null } の manager の name を返す。manager が null なら「未定」
//     例: managerName({ manager: null }) → "未定"
// 引数と戻り値に型注釈を付ける。
// ?. と ?? で、値がない場合を扱う。

export function managerName(team: { manager: { name: string } | null }): string {
  return team.manager?.name ?? "未定";
}

export function managerList(teams: readonly { manager: { name: string } | null }[]): string {
  return teams
    .filter((t) => t.manager !== null)
    .map((t) => managerName(t))
    .join("、");
}

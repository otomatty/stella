// 問15 型 Member を Named & Aged & { role: "admin" | "member" } として定義して export し、isAdultAdmin(member: Member) を書く。role が admin で18歳以上なら true
//     例: isAdultAdmin({ name: "山田", age: 30, role: "admin" }) → true
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。

export type Named = { name: string };

export type Aged = { age: number };

export type Member = Named & Aged & { role: "admin" | "member" };

export function isAdultAdmin(member: Member): boolean {
  return member.role === "admin" && member.age >= 18;
}

export function adminNames(rows: readonly (Member | null)[]): string[] {
  const names: string[] = [];
  for (const p of rows) {
    if (p !== null && isAdultAdmin(p)) {
      names.push(p.name);
    }
  }
  return names;
}

// 問17 User の形ならそれを、そうでなければ null を返す（型ガード関数を自分で書いて使う）
//     例: toUserOrNull("x") → null
// 定義済みの User 型を使い、型ガード関数の戻り値の型は value is User と書いてください。

export type User = { name: string; age: number };

export function toUserOrNull(value: unknown): User | null {
  const looksLikeUser = (v: unknown): v is User =>
    typeof v === "object" &&
    v !== null &&
    "name" in v &&
    "age" in v &&
    typeof v.name === "string" &&
    typeof v.age === "number";
  return looksLikeUser(value) ? value : null;
}

export function validUserNames(values: readonly unknown[], min = 18): string[] {
  const names: string[] = [];
  for (const v of values) {
    const u = toUserOrNull(v);
    if (u !== null && u.age >= min) {
      names.push(u.name);
    }
  }
  return names;
}

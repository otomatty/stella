// 問10 「名前（年齢歳）」を返す。Cat でも Dog でも渡せる
//     例: introduce(ミケ) → "ミケ（3歳）"
// 引数と戻り値には型注釈を付けます。

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function introduce(x: { name: string; age: number }): string {
  return `${x.name}（${x.age}歳）`;
}

export function adultLabel(x: { name: string; age: number }): string {
  return `${introduce(x)}・${x.age >= 18 ? "成人" : "未成年"}`;
}

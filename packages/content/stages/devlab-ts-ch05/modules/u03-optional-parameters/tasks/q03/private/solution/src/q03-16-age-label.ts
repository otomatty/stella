// 問16 省略できる age だけを受け取る。「30歳」、省略したら「年齢不明」
//     例: ageLabel() → "年齢不明"
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。

export function ageLabel(age?: number): string {
  return age === undefined ? "年齢不明" : `${age}歳`;
}

export function badge(name: string, age?: number, title?: string): string {
  const n = name.trim();
  if (n === "") {
    throw new Error("名前が必要です");
  }
  if (age !== undefined && (!Number.isInteger(age) || age < 0)) {
    throw new RangeError("年齢が不正です");
  }
  return `${n}${title ?? "さん"}（${ageLabel(age)}）`;
}

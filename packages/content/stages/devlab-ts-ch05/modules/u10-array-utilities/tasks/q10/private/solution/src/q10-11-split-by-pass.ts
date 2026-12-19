// 問11 border 点以上の生徒とそれ以外に分け、[合格の配列, 不合格の配列] を返す
//     例: splitByPass(students, 70) → [[山田], [鈴木]]
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。

export type Student = { name: string; grade: number; score: number };

export function splitByPass(students: readonly Student[], border: number): [Student[], Student[]] {
  return [students.filter((s) => s.score >= border), students.filter((s) => s.score < border)];
}

export function passList(
  students: readonly Student[],
  border = 60,
): { yes: string[]; no: string[] } {
  const [yes, no] = splitByPass(students, border);
  return { yes: yes.map((s) => s.name), no: no.map((s) => s.name) };
}

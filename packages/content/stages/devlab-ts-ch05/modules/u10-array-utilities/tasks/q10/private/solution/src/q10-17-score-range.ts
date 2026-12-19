// 問17 [最低点, 最高点] を返す。空の配列なら Error を投げる
//     例: scoreRange(students) → [60, 95]
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。

export type Student = { name: string; grade: number; score: number };

export function scoreRange(students: readonly Student[]): [number, number] {
  if (students.length === 0) {
    throw new Error("生徒がいません");
  }
  const scores = students.map((s) => s.score);
  return [Math.min(...scores), Math.max(...scores)];
}

export function rangeByGrade(
  grade: number,
  ...groups: (readonly Student[])[]
): [number, number] | undefined {
  const rows: Student[] = [];
  for (const group of groups) {
    rows.push(...group.filter((s) => s.grade === grade));
  }
  return rows.length > 0 ? scoreRange(rows) : undefined;
}

// 問15 全員が border 点以上なら true（every を使う）
//     例: everyonePassed(students, 60) → true
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。

export type Student = { name: string; grade: number; score: number };

export function everyonePassed(students: readonly Student[], border: number): boolean {
  return students.every((s) => s.score >= border);
}

export function passedGrades(students: readonly Student[], border: number): number[] {
  const seen: number[] = [];
  for (const { grade } of students) {
    if (!seen.includes(grade)) {
      seen.push(grade);
    }
  }
  return seen.filter((g) =>
    everyonePassed(
      students.filter((s) => s.grade === g),
      border,
    ),
  );
}

// 問19 name の生徒の点数だけを score にした新しい配列を返す。元の配列と生徒は変えない
//     例: updateScore(students, "山田", 90) → 山田の点数が 90 の新しい配列
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。

export type Student = { name: string; grade: number; score: number };

export function updateScore(students: readonly Student[], name: string, score: number): Student[] {
  return students.map((s) => (s.name === name ? { ...s, score } : s));
}

export function corrected(
  students: readonly Student[],
  { name, score }: { name: string; score: number },
  log: string[],
): Student[] {
  if (score < 0 || score > 100 || !Number.isInteger(score)) {
    throw new Error("範囲外");
  }
  const count = students.filter((s) => s.name === name).length;
  log.push(count === 0 ? "未登録" : `${name}: ${count}件`);
  return updateScore(students, name, score);
}

// 問18 名前で生徒を探す（find を使う）。いなければ undefined
//     例: findByName(students, "佐藤") → 佐藤
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。

export type Student = { name: string; grade: number; score: number };

export function findByName(students: readonly Student[], name: string): Student | undefined {
  return students.find((s) => s.name === name);
}

export function scoreLabel(students: readonly Student[], name: string, border?: number): string {
  const s = findByName(students, name.trim());
  if (s === undefined) {
    return "未登録";
  }
  const suffix = border === undefined ? "" : s.score >= border ? "（合格）" : "（不合格）";
  return `${s.name}：${s.score}点${suffix}`;
}

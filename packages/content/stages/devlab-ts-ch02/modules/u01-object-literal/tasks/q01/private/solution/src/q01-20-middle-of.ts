// 問20 区間 { start, end } の真ん中の値を返す
//     例: middleOf({ start: 2, end: 8 }) → 5
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function middleOf(range: { start: number; end: number }): number {
  return (range.start + range.end) / 2;
}

export function studentReport(
  name: string,
  math: number,
  english: number,
  science: number,
): { name: string; average: number; label: string } {
  const student = name.trim();
  if (student === "") {
    throw new Error("名前が必要です");
  }
  const scores = { math, english, science };
  const average = Math.round((scores.math + scores.english + scores.science) / 3);
  const grade = average >= 80 ? "A" : average >= 60 ? "B" : "C";
  return { name: student, average, label: `${student}：${average}点（${grade}）` };
}

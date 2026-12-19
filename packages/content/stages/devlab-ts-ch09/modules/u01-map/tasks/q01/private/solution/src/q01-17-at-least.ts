// 問17 値が min 以上のものだけを残した新しい Map を返す
//     例: atLeast(Map { "山田" => 80, "佐藤" => 65 }, 70) → Map { "山田" => 80 }
// 引数と戻り値に型注釈を付けます。

export function atLeast(scores: Map<string, number>, min: number): Map<string, number> {
  return new Map([...scores].filter(([, score]) => score >= min));
}

export function splitScores(
  scores: Map<string, number>,
  min: number,
): { passed: Map<string, number>; other: Map<string, number>; total: number } {
  const passed = atLeast(scores, min);
  const other = new Map<string, number>();
  let total = 0;
  for (const [name, n] of scores) {
    if (passed.has(name)) {
      total += n;
    } else {
      other.set(name, n);
    }
  }
  return { passed, other, total };
}

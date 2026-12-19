// 問18 1 → 2 → 3 の順に次のレベルを返す（3 は 3 のまま）。引数と戻り値の型は (typeof LEVELS)[number]
//     例: nextLevel(1) → 2
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。

export const LEVELS = [1, 2, 3] as const;

export function nextLevel(level: (typeof LEVELS)[number]): (typeof LEVELS)[number] {
  return LEVELS[LEVELS.indexOf(level) + 1] ?? level;
}

export function levelHistory(
  start: (typeof LEVELS)[number],
  ...steps: ("up" | "reset" | "stay")[]
): (typeof LEVELS)[number][] {
  const out: (typeof LEVELS)[number][] = [];
  let current = start;
  for (const step of steps) {
    if (step === "up") {
      current = nextLevel(current);
    } else if (step === "reset") {
      current = start;
    }
    out.push(current);
  }
  return out;
}

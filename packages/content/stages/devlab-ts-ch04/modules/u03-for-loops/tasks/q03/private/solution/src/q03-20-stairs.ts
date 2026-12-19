// 問20 "*" を1個、2個…n 個並べた文字列の配列を返す
//     例: stairs(3) → ["*", "**", "***"]
// 引数と戻り値に型注釈を付けます。
// for 文か for-of 文で繰り返します。map や filter などでループを置き換えないでください。
export function stairs(n: number): string[] {
  const result: string[] = [];
  for (let i = 1; i <= n; i++) {
    result.push("*".repeat(i));
  }
  return result;
}

export function progressBars(
  groups: readonly (readonly ("high" | "middle" | "low")[])[],
): string[] {
  const levels = stairs(10);
  const out: string[] = [];
  for (const group of groups) {
    let sum = 0;
    for (const priority of group) {
      switch (priority) {
        case "high":
          sum += 3;
          break;
        case "middle":
          sum += 2;
          break;
        case "low":
          sum++;
          break;
      }
    }
    out.push(levels[Math.min(10, sum) - 1] ?? "");
  }
  return out;
}

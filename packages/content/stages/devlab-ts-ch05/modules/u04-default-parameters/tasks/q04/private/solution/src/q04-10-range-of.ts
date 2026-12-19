// 問10 end 未満の数を、start から step ずつ増やした配列を返す。引数は rangeOf(end, start, step) の順で、start を省略したら 0、step を省略したら 1
//     例: rangeOf(3) → [0, 1, 2]
//     例: rangeOf(10, 2, 3) → [2, 5, 8]
// 省略時の値は、引数に times = 2 のように書いてください。
// 必須の引数と戻り値には型注釈を付けてください。

export function rangeOf(end: number, start = 0, step = 1): number[] {
  if (!Number.isInteger(step) || step <= 0) {
    throw new Error("step が不正です");
  }
  const result: number[] = [];
  for (let i = start; i < end; i += step) {
    result.push(i);
  }
  return result;
}

export function pages(total: number, perPage = 10, start = 1): number[] {
  const max = Math.ceil(total / perPage);
  return rangeOf(max + 1, start);
}

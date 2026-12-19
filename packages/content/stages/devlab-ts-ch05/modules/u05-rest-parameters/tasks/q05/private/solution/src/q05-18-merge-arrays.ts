// 問18 いくつかの配列を受け取り、1つにつないだ配列を返す
//     例: mergeArrays([1, 2], [3], []) → [1, 2, 3]
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。

export function mergeArrays(...arrays: (readonly number[])[]): number[] {
  const result: number[] = [];
  for (const array of arrays) {
    result.push(...array);
  }
  return result;
}

export function mergedMean(lower: number, ...groups: (readonly number[])[]): number | undefined {
  const eligible = mergeArrays(...groups).filter((n) => n >= lower);
  if (eligible.length === 0) {
    return undefined;
  }
  let total = 0;
  for (const n of eligible) {
    total += n;
  }
  return total / eligible.length;
}

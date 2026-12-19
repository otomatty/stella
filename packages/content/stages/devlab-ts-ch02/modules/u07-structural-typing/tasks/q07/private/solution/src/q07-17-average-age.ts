// 問17 age の平均を返す。空の配列なら 0
//     例: averageAge([ミケ, ポチ]) → 4
// 引数と戻り値には型注釈を付けます。

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function averageAge(items: readonly { age: number }[]): number {
  if (items.length === 0) {
    return 0;
  }
  let total = 0;
  for (const item of items) {
    total += item.age;
  }
  return total / items.length;
}

export function atLeastAverage(
  items: readonly { name: string; age: number }[],
): [string, number][] {
  const mean = averageAge(items);
  return items.filter((x) => x.age >= mean).map((x) => [x.name, x.age]);
}

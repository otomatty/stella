// 問19 0番目、2番目、4番目…の要素だけを合計する
//     例: sumEvenIndex([1, 2, 3, 4, 5]) → 9
// 引数と戻り値には型注釈を付けます。
// 要素とその位置を順に見るには forEach が使えます。
export function sumEvenIndex(numbers: readonly number[]): number {
  let total = 0;
  numbers.forEach((n, i) => {
    if (i % 2 === 0) {
      total += n;
    }
  });
  return total;
}

export function alternatingTotal(lines: readonly { price: number; count?: number }[]): {
  even: number;
  odd: number;
} {
  const amounts = lines.map((x) => x.price * (x.count ?? 1));
  const even = sumEvenIndex(amounts);
  let total = 0;
  for (const n of amounts) {
    total += n;
  }
  return { even, odd: total - even };
}

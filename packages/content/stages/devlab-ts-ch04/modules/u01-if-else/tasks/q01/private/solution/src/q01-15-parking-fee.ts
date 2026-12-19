// 問15 駐車料金を返す。30分以下なら無料。30分を超えたら、停めた時間全体について30分ごとに 200円（30分に満たない分も 200円）
//     例: parkingFee(61) → 600
// 引数と戻り値に型注釈を付けます。
// if-else 文で分けます。短い場合は三項演算子でも構いません。
export function parkingFee(minutes: number): number {
  if (minutes <= 30) {
    return 0;
  }
  return Math.ceil(minutes / 30) * 200;
}

export function parkingTotal(
  minutes: number,
  options: { freeMinutes?: number; cap?: number },
): number {
  const left = minutes - (options.freeMinutes ?? 0);
  const fee = parkingFee(left < 0 ? 0 : left);
  if (options.cap !== undefined && fee > options.cap) {
    return options.cap;
  }
  return fee;
}

// 問20 0以上の整数の各桁を、上の桁から並べた配列を返す。0 は [0]（do-while で書く）
//     例: digitsOf(305) → [3, 0, 5]
// 引数と戻り値に型注釈を付けます。
export function digitsOf(n: number): number[] {
  const digits: number[] = [];
  let rest = n;
  do {
    digits.unshift(rest % 10);
    rest = Math.floor(rest / 10);
  } while (rest > 0);
  return digits;
}

export function digitReport(values: readonly number[]): {
  count: number;
  total: number;
  labels: string[];
} {
  let count = 0;
  let total = 0;
  const labels: string[] = [];
  for (const n of values) {
    if (n < 0) {
      break;
    }
    if (n === 0) {
      continue;
    }
    let sum = 0;
    for (const digit of digitsOf(n)) {
      sum += digit;
    }
    count++;
    total += sum;
    switch (sum) {
      case 1:
        labels.push("I");
        break;
      case 2:
        labels.push("II");
        break;
      case 3:
        labels.push("III");
        break;
      case 4:
        labels.push("IV");
        break;
      case 5:
        labels.push("V");
        break;
      default:
        labels.push("-");
    }
  }
  return { count, total, labels };
}

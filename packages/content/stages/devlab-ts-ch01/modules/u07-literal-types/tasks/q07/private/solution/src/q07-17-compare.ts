// 問17 a が小さければ -1、等しければ 0、大きければ 1 を返す
//     例: compare(2, 5) → -1
// 引数や戻り値が決まった値だけを取る場合は、リテラル型を | でつないで型注釈を書いてください。
export function compare(a: number, b: number): -1 | 0 | 1 {
  if (a < b) {
    return -1;
  }
  if (a > b) {
    return 1;
  }
  return 0;
}

export function trend(before: number, after: number): "上昇" | "同じ" | "下降" | "計測不可" {
  if (!Number.isFinite(before) || !Number.isFinite(after)) {
    return "計測不可";
  }
  const diff = compare(Math.round(before * 10), Math.round(after * 10));
  if (diff === 0) {
    return "同じ";
  }
  return diff < 0 ? "上昇" : "下降";
}

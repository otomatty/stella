// 問8 タプル [a, b] を受け取り、[b, a] を返す
//     例: swapped([1, 2]) → [2, 1]
// 引数と戻り値には型注釈を付けてください。
// タプルは引数の位置で分割代入してください。

export function swapped([a, b]: [number, number]): [number, number] {
  return [b, a];
}

export function translatedYX(
  [x, y]: [number, number],
  [dx, dy]: [number, number],
): [number, number] {
  return swapped([x + dx, y + dy]);
}

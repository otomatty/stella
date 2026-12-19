// 問13 "left" なら x を1減らし、"right" なら1増やした値を返す
//     例: moveX(5, "left") → 4
// 戻り値には型注釈を付けてください。
// 引数には、決まった値のリテラル型を | でつないで型注釈を書いてください。
export function moveX(x: number, direction: "left" | "right"): number {
  return direction === "left" ? x - 1 : x + 1;
}

export function moveOnLine(x: number, direction: "left" | "right", max: number): number {
  return Math.max(0, Math.min(max, moveX(x, direction)));
}

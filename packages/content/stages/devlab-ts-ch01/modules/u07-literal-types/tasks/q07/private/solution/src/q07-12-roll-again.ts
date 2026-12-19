// 問12 サイコロの目（1〜6）を受け取り、6 なら true を返す
//     例: rollAgain(6) → true
// 戻り値には型注釈を付けてください。
// 引数には、決まった値のリテラル型を | でつないで型注釈を書いてください。
export function rollAgain(face: 1 | 2 | 3 | 4 | 5 | 6): boolean {
  return face === 6;
}

export function turn(face: 1 | 2 | 3 | 4 | 5 | 6, rolls: number): "続行" | "交代" {
  return rollAgain(face) && rolls < 3 ? "続行" : "交代";
}

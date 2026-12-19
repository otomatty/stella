// 問7 interface FixedPoint（x と y、どちらも読み取り専用の数値）と、関数 origin()（{ x: 0, y: 0 } を返す）を書く
//     例: origin() → { x: 0, y: 0 }
// 型は interface で宣言してください。
// 引数と戻り値には型注釈を付けてください。
export interface FixedPoint {
  readonly x: number;
  readonly y: number;
}

export function origin(): FixedPoint {
  return { x: 0, y: 0 };
}

export function shiftPoint(p: FixedPoint, dx: number, dy: number): FixedPoint {
  return { x: p.x + dx, y: p.y + dy };
}

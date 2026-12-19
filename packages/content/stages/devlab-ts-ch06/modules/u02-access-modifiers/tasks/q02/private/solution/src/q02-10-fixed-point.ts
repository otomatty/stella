// 問10 FixedPoint(x, y)。x と y は読み取り専用。moved(dx, dy) で動かした新しい FixedPoint を返す
//     例: new FixedPoint(1, 2).moved(3, 3) → FixedPoint(4, 5)
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class FixedPoint {
  constructor(
    readonly x: number,
    readonly y: number,
  ) {}

  moved(dx: number, dy: number): FixedPoint {
    return new FixedPoint(this.x + dx, this.y + dy);
  }
}

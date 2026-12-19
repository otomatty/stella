// 問1 Point(x, y)。フィールド x と y。label() で "(1, 2)" を返す
//     例: new Point(1, 2).label() → "(1, 2)"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Point {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  label(): string {
    return `(${this.x}, ${this.y})`;
  }
}

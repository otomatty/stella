// 問10 Point2D(x, y) の label() は "(1, 2)"。Point2D を継承した Point3D(x, y, z) の label() は "(1, 2, 3)"
//     例: new Point3D(1, 2, 3).label() → "(1, 2, 3)"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 子クラスの constructor では、最初に super(…) で親の constructor を呼んでください。
export class Point2D {
  constructor(
    readonly x: number,
    readonly y: number,
  ) {}

  label(): string {
    return `(${this.x}, ${this.y})`;
  }
}

export class Point3D extends Point2D {
  constructor(
    x: number,
    y: number,
    readonly z: number,
  ) {
    super(x, y);
  }

  override label(): string {
    return `(${this.x}, ${this.y}, ${this.z})`;
  }
}

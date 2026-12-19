// 問2 Shape の area() は 0。Shape を継承した Square(size) の area() は size × size
//     例: new Square(3).area() → 9
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 子クラスの constructor では、最初に super(…) で親の constructor を呼んでください。
export class Shape {
  area(): number {
    return 0;
  }
}

export class Square extends Shape {
  constructor(readonly size: number) {
    super();
  }

  override area(): number {
    return this.size * this.size;
  }
}

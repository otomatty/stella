// 問13 Rectangle(width, height) の area()。Rectangle を継承した SquareRect(size) は super(size, size) を呼ぶ
//     例: new SquareRect(4).area() → 16
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Rectangle {
  constructor(
    readonly width: number,
    readonly height: number,
  ) {}

  area(): number {
    return this.width * this.height;
  }
}

export class SquareRect extends Rectangle {
  constructor(size: number) {
    super(size, size);
  }
}

export function largestRect(items: readonly Rectangle[]): Rectangle | undefined {
  let best: Rectangle | undefined;
  for (const r of items) {
    if (best === undefined || r.area() > best.area()) {
      best = r;
    }
  }
  return best;
}

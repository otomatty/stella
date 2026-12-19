// 問20 Polygon(sides) の describe() は "5角形"。Polygon を継承した Triangle の constructor は引数なしで super(3) を呼ぶ
//     例: new Triangle().describe() → "3角形"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Polygon implements Described {
  constructor(readonly sides: number) {}

  describe(): string {
    return `${this.sides}角形`;
  }
}

export class Triangle extends Polygon {
  constructor() {
    super(3);
  }
}

export interface Described {
  describe(): string;
}
export class NamedPolygon extends Polygon {
  constructor(
    sides: number,
    private readonly name: string,
  ) {
    super(sides);
  }
  override describe(): string {
    return `${this.name}（${super.describe()}）`;
  }
}
export function polygonReport(
  shapes: readonly Polygon[],
  accept: (sides: number) => boolean,
): { triangles: number; names: string[]; sides: number } {
  const selected = shapes.filter((p) => accept(p.sides)).sort((a, b) => a.sides - b.sides);
  let sides = 0;
  let triangles = 0;
  const names: string[] = [];
  for (const item of selected) {
    if (item instanceof Triangle) {
      triangles++;
    }
    sides += item.sides;
    names.push(item.describe());
  }
  return { triangles, names, sides };
}

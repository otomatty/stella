// 問2 interface HasArea（area(): number）と、それを実装する class Square(size) を書く
//     例: new Square(3).area() → 9
// 型は interface で宣言し、クラスには implements HasArea を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface HasArea {
  area(): number;
}

export class Square implements HasArea {
  constructor(private readonly size: number) {}

  area(): number {
    return this.size * this.size;
  }
}

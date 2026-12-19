// 問18 Vector(x, y)。plus(other) で足した新しい Vector を返す。length() で長さ（Math.hypot）を返す
//     例: new Vector(1, 2).plus(new Vector(2, 2)).length() → 5
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Vector {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  plus(other: Vector): Vector {
    return new Vector(this.x + other.x, this.y + other.y);
  }

  length(): number {
    return Math.hypot(this.x, this.y);
  }

  path(...moves: Vector[]): Vector[] {
    let current = new Vector(this.x, this.y);
    const path: Vector[] = [];
    for (const move of moves) {
      current = current.plus(move);
      path.push(current);
    }
    return path;
  }
}

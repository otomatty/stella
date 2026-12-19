// 問13 Dice(faces)。isValid(n) で、n が 1 以上 faces 以下の整数なら true
//     例: new Dice(6).isValid(7) → false
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class Dice {
  faces: number;

  constructor(faces: number) {
    this.faces = faces;
  }

  isValid(n: number): boolean {
    return Number.isInteger(n) && n >= 1 && n <= this.faces;
  }

  total(...rolls: number[]): number {
    let sum = 0;
    for (const n of rolls) {
      if (this.isValid(n)) {
        sum += n;
      }
    }
    return sum;
  }
}

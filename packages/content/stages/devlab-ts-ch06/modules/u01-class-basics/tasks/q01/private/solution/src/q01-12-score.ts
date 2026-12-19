// 問12 Score。フィールド points の初期値は 0。add(n) で足す（何も返さない）。reset() で 0 に戻す（何も返さない）
//     例: add(10)、add(5) の後の points → 15
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Score {
  points = 0;

  add(n: number): void {
    this.previous.push(this.points);
    this.points += n;
  }

  reset(): void {
    this.previous = [];
    this.points = 0;
  }

  previous: number[] = [];
  undo(): boolean {
    const x = this.previous.pop();
    if (x === undefined) {
      return false;
    }
    this.points = x;
    return true;
  }
}

// 問4 Tally。フィールド count の初期値は 0。increment() で1増やし、増やした後の値を返す
//     例: new Tally().increment() → 1
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Tally {
  count = 0;

  increment(): number {
    this.count++;
    return this.count;
  }
}

// 問3 HiddenCounter。count は private（初期値 0）。increment() で1増やして返す。current() で今の値を返す
//     例: increment() を2回 → current() は 2
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class HiddenCounter {
  private count = 0;

  increment(): number {
    this.count++;
    return this.count;
  }

  current(): number {
    return this.count;
  }
}

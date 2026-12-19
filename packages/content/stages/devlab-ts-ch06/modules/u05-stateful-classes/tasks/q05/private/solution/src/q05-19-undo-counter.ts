// 問19 UndoCounter。increment()（何も返さない）。undo() で直前の increment を取り消す（取り消すものがなければ何もしない）。value() で今の値を返す
//     例: increment() を2回、undo() → value() は 1
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class UndoCounter {
  private count = 0;
  private steps = 0;

  increment(): void {
    this.redoCount = 0;
    this.count++;
    this.steps++;
  }

  undo(): void {
    if (this.steps > 0) {
      this.count--;
      this.steps--;
      this.redoCount++;
    }
  }

  value(): number {
    return this.count;
  }

  private redoCount = 0;
  redo(): boolean {
    if (this.redoCount === 0) {
      return false;
    }
    this.redoCount--;
    this.count++;
    this.steps++;
    return true;
  }
  run(...ops: ("inc" | "undo" | "redo")[]): number[] {
    const log: number[] = [];
    for (const op of ops) {
      switch (op) {
        case "inc":
          this.increment();
          break;
        case "undo":
          this.undo();
          break;
        case "redo":
          this.redo();
          break;
      }
      log.push(this.value());
    }
    return log;
  }
}

export class LimitedCounter extends UndoCounter {
  constructor(private readonly limit: number) {
    super();
  }
  override increment(): void {
    if (this.value() >= this.limit) {
      throw new Error("上限です");
    }
    super.increment();
  }
}

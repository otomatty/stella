// 問8 Counter の value は 0 から。increment() で1増やして返す。Counter を継承した DoubleCounter の increment() は2増やして返す（super.increment() を2回呼んでもよい）
//     例: new DoubleCounter().increment() → 2
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Counter {
  value = 0;

  increment(): number {
    this.value++;
    return this.value;
  }
}

export class DoubleCounter extends Counter {
  override increment(): number {
    super.increment();
    return super.increment();
  }

  advance(n: number): number[] {
    const out: number[] = [];
    for (let i = 0; i < n; i++) {
      out.push(this.increment());
    }
    return out;
  }
}

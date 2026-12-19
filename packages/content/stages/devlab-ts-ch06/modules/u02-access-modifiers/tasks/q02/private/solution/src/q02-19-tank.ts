// 問19 Tank(capacity)。capacity は読み取り専用。量は private（初期値 0）。refill(n) で足すが capacity を超えない。足した後の量を返す
//     例: new Tank(50) で refill(30)、refill(30) → 50
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Tank {
  private amount = 0;

  constructor(readonly capacity: number) {}

  refill(n: number): number {
    this.amount = Math.min(this.amount + n, this.capacity);
    return this.amount;
  }

  transfer(to: Tank, n: number): number {
    if (to === this) {
      return 0;
    }
    const moved = Math.min(this.amount, to.capacity - to.amount, n);
    this.amount -= moved;
    to.refill(moved);
    return moved;
  }
}

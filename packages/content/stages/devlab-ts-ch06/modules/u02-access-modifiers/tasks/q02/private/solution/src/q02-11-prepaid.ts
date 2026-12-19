// 問11 Prepaid(initial)。残高は private。pay(n) で減らす（足りなければ "残高が足りません" の Error。何も返さない）。getBalance() で返す
//     例: new Prepaid(1000) で pay(300) → getBalance() は 700
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Prepaid {
  constructor(private balance: number) {}

  pay(n: number): void {
    if (n > this.balance) {
      throw new Error("残高が足りません");
    }
    this.balance -= n;
  }

  getBalance(): number {
    return this.balance;
  }

  payAll(...amounts: number[]): boolean {
    const start = this.balance;
    try {
      for (const n of amounts) {
        this.pay(n);
      }
      return true;
    } catch {
      this.balance = start;
      return false;
    }
  }
}

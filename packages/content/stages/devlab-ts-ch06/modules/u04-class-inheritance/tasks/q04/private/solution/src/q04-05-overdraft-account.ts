// 問5 Wallet(balance) の withdraw(n) は残高を減らして返す（残高より多ければ "残高が足りません" の Error）。Wallet を継承した OverdraftAccount(balance, limit) は、残高が -limit になるまで引き出せる。balance は protected にする
//     例: new OverdraftAccount(100, 500).withdraw(300) → -200
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 子クラスの constructor では、最初に super(…) で親の constructor を呼んでください。
export class Wallet {
  constructor(protected balance: number) {}

  withdraw(n: number): number {
    if (n > this.balance) {
      throw new Error("残高が足りません");
    }
    this.balance -= n;
    return this.balance;
  }
}

export class OverdraftAccount extends Wallet {
  constructor(
    balance: number,
    private readonly limit: number,
  ) {
    super(balance);
  }

  override withdraw(n: number): number {
    if (this.balance - n < -this.limit) {
      throw new Error("残高が足りません");
    }
    this.balance -= n;
    return this.balance;
  }
}

// 問13 HistoryWallet。deposit(n) と withdraw(n)（残高不足は "残高が足りません" の Error）は、変えた後の残高を返す。history() で "+1000"、"-300" の形の履歴を返す
//     例: deposit(1000)、withdraw(300) → history() は ["+1000", "-300"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
export class HistoryWallet {
  private balance = 0;
  private entries: string[] = [];

  deposit(n: number): number {
    this.balance += n;
    this.entries.push(`+${n}`);
    return this.balance;
  }

  withdraw(n: number): number {
    if (n > this.balance) {
      throw new Error("残高が足りません");
    }
    this.balance -= n;
    this.entries.push(`-${n}`);
    return this.balance;
  }

  history(): string[] {
    return [...this.entries];
  }

  apply(changes: readonly number[]): boolean {
    const original = this.balance;
    const log = this.history();
    try {
      for (const n of changes) {
        if (n < 0) {
          this.withdraw(-n);
        } else if (n > 0) {
          this.deposit(n);
        }
      }
      return true;
    } catch {
      this.balance = original;
      this.entries = log;
      return false;
    }
  }
}

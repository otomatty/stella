// 問8 Purse(money)。spend(amount) で、足りれば money を減らして true、足りなければ何もせず false を返す
//     例: new Purse(500).spend(800) → false
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Purse {
  money: number;

  constructor(money: number) {
    this.money = money;
  }

  spend(amount: number): boolean {
    if (amount < 0 || amount > this.money) {
      return false;
    }
    this.money -= amount;
    return true;
  }
}

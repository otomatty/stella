// 問5 ShoppingCart。add(name, price, quantity = 1) で足す（同じ name なら個数を増やす。何も返さない）。remove(name)（何も返さない）。total() で合計金額を返す
//     例: add("りんご", 150, 2)、add("みかん", 80) → total() は 380
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class ShoppingCart {
  private lines: { name: string; price: number; quantity: number }[] = [];

  add(name: string, price: number, quantity = 1): void {
    const line = this.lines.find((l) => l.name === name);
    if (line === undefined) {
      this.lines.push({ name, price, quantity });
    } else {
      line.quantity += quantity;
    }
  }

  remove(name: string): void {
    this.lines = this.lines.filter((l) => l.name !== name);
  }

  total(): number {
    let sum = 0;
    for (const line of this.lines) {
      sum += line.price * line.quantity;
    }
    return sum;
  }
}

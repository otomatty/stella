// 問14 Cart。フィールド items（{ name: string; price: number } の配列、初期値は []）。add(name, price) で足す（何も返さない）。total() で合計金額を返す
//     例: add("りんご", 150)、add("みかん", 80) の後の total() → 230
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Cart {
  items: { name: string; price: number }[] = [];

  add(name: string, price: number): void {
    this.items.push({ name, price });
  }

  total(): number {
    let sum = 0;
    for (const item of this.items) {
      sum += item.price;
    }
    return sum;
  }

  remove(name: string): number {
    const count = this.items.length;
    this.items = this.items.filter((item) => item.name !== name);
    return count - this.items.length;
  }
}

// 問7 Stock。在庫 { [item: string]: number } は private（初期値 {}）。add(item, n) で増やす（何も返さない）。count(item) で数を返す（なければ 0）
//     例: add("りんご", 3) の後の count("りんご") → 3
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Stock {
  private items: { [item: string]: number } = {};

  add(item: string, n: number): void {
    this.items[item] = (this.items[item] ?? 0) + n;
  }

  count(item: string): number {
    return this.items[item] ?? 0;
  }

  take(item: string, n: number): boolean {
    const left = this.count(item) - n;
    if (left < 0) {
      return false;
    }
    this.items[item] = left;
    return true;
  }
}

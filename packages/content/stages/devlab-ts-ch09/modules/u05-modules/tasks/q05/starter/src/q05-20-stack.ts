// 問20 下のクラス Stack を export する
//
// 入力: なし（このファイルのクラス Stack を export する問題）
// 出力: ほかのファイルから import { Stack } で使えるクラス Stack（push・pop・size を持つ）。クラスの中身は変えない
// 例:
//   new Stack() で作れる
//   push(1) と push(2) のあと pop() → 2、size → 1
// 条件:
//   - 名前付き export にする
//   - クラスの中身は変えない
class Stack {
  private items: number[] = [];

  push(n: number): void {
    this.items.push(n);
  }

  pop(): number | undefined {
    return this.items.pop();
  }

  get size(): number {
    return this.items.length;
  }
}

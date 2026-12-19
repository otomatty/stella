// 問9 NumberStack。フィールド items（数値の配列、初期値は []）。push(n) で積む（何も返さない）。pop() で最後に積んだものを取り出して返す（空なら undefined）。size() で数を返す
//     例: push(1)、push(2) の後の pop() → 2
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class NumberStack {
  items: number[] = [];

  push(n: number): void {
    this.items.push(n);
  }

  pop(): number | undefined {
    return this.items.pop();
  }

  size(): number {
    return this.items.length;
  }
}

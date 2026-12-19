// 問10 TextQueue。フィールド items（文字列の配列、初期値は []）。enqueue(text) で末尾に足す（何も返さない）。dequeue() で先頭を取り出して返す（空なら undefined）
//     例: enqueue("a")、enqueue("b") の後の dequeue() → "a"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class TextQueue {
  items: string[] = [];

  enqueue(text: string): void {
    this.items.push(text);
  }

  dequeue(): string | undefined {
    return this.items.shift();
  }

  take(n: number): string[] {
    const out: string[] = [];
    while (out.length < n) {
      const x = this.dequeue();
      if (x === undefined) {
        break;
      }
      out.push(x);
    }
    return out;
  }
}

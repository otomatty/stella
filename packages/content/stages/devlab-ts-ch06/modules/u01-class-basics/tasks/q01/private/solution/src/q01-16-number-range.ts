// 問16 NumberRange(start, end)。includes(n) で start 以上 end 以下なら true。size() で含まれる整数の個数（end - start + 1）を返す
//     例: new NumberRange(3, 7).size() → 5
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class NumberRange {
  start: number;
  end: number;

  constructor(start: number, end: number) {
    this.start = start;
    this.end = end;
  }

  includes(n: number): boolean {
    return n >= this.start && n <= this.end;
  }

  size(): number {
    return this.end - this.start + 1;
  }

  select(accept: (n: number) => boolean): number[] {
    const out: number[] = [];
    for (let n = this.start; n <= this.end; n++) {
      if (accept(n)) {
        out.push(n);
      }
    }
    return out;
  }
}

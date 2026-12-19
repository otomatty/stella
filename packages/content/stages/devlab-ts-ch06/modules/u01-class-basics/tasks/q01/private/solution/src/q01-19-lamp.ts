// 問19 Lamp。フィールド on の初期値は false。toggle() で on を反転し、反転した後の値を返す
//     例: new Lamp().toggle() → true
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Lamp {
  on = false;

  toggle(): boolean {
    this.previous.push(this.on);
    this.on = !this.on;
    return this.on;
  }

  previous: boolean[] = [];
  run(...ops: ("toggle" | "undo" | "reset")[]): boolean[] {
    const out: boolean[] = [];
    for (const op of ops) {
      switch (op) {
        case "toggle":
          this.toggle();
          break;
        case "undo":
          this.on = this.previous.pop() ?? this.on;
          break;
        case "reset":
          this.previous = [];
          this.on = false;
          break;
      }
      out.push(this.on);
    }
    return out;
  }
}

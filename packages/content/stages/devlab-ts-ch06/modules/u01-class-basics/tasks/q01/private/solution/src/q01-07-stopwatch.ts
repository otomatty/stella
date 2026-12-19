// 問7 Stopwatch。フィールド seconds の初期値は 0。tick() で1秒進める（何も返さない）。text() で "00:05" の形（分:秒、どちらも2桁）を返す
//     例: 5回 tick() した後の text() → "00:05"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class Stopwatch {
  seconds = 0;

  tick(): void {
    this.seconds++;
  }

  text(): string {
    const m = String(Math.floor(this.seconds / 60)).padStart(2, "0");
    const s = String(this.seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  }
}

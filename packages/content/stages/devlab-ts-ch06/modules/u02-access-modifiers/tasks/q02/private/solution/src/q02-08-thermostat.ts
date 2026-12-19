// 問8 Thermostat。設定温度は private（初期値 20）。setTarget(n) で変える（10〜30 の外なら "10〜30度にしてください" の Error）。getTarget() で返す
//     例: setTarget(25) の後の getTarget() → 25
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Thermostat {
  private target = 20;

  setTarget(n: number): void {
    if (n < 10 || n > 30) {
      throw new Error("10〜30度にしてください");
    }
    this.target = n;
  }

  getTarget(): number {
    return this.target;
  }
}

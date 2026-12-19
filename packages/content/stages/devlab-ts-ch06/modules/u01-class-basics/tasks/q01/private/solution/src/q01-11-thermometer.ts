// 問11 Thermometer(celsius)。toFahrenheit() で華氏（摂氏 × 9 ÷ 5 + 32）を返す
//     例: new Thermometer(100).toFahrenheit() → 212
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class Thermometer {
  celsius: number;

  constructor(celsius: number) {
    this.celsius = celsius;
  }

  toFahrenheit(): number {
    return (this.celsius * 9) / 5 + 32;
  }

  label(unit: "C" | "F" = "C"): string {
    return unit === "F" ? `${this.toFahrenheit()}℉` : `${this.celsius}℃`;
  }
}

// 問4 Vehicle(wheels) の describe() は "車輪 4つ"。Vehicle を継承した Bicycle の constructor は引数なしで super(2) を呼ぶ
//     例: new Bicycle().describe() → "車輪 2つ"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Vehicle {
  constructor(readonly wheels: number) {}

  describe(): string {
    return `車輪 ${this.wheels}つ`;
  }
}

export class Bicycle extends Vehicle {
  constructor() {
    super(2);
  }
}

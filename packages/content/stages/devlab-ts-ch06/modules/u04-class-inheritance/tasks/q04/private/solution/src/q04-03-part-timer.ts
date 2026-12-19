// 問3 Staff(name, salary) の pay() は salary。Staff を継承した PartTimer(name, hourly, hours) は super(name, 0) を呼び、pay() は hourly × hours
//     例: new PartTimer("鈴木", 1200, 10).pay() → 12000
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Staff {
  constructor(
    readonly name: string,
    readonly salary: number,
  ) {}

  pay(): number {
    return this.salary;
  }
}

export class PartTimer extends Staff {
  constructor(
    name: string,
    readonly hourly: number,
    readonly hours: number,
  ) {
    super(name, 0);
  }

  override pay(): number {
    return this.hourly * this.hours;
  }
}

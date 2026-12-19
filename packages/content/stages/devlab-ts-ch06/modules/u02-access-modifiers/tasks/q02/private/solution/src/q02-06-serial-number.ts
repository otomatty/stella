// 問6 SerialNumber(prefix)。次の番号は private（初期値 1）。next() で "A-1"、"A-2"… を返す（prefix が "A" のとき）
//     例: new SerialNumber("A").next() → "A-1"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// 作った後に値を変えないフィールドには readonly を付けてください。
export class SerialNumber {
  private nextNumber = 1;

  constructor(private readonly prefix: string) {}

  next(): string {
    const value = `${this.prefix}-${this.nextNumber}`;
    this.nextNumber++;
    return value;
  }
}

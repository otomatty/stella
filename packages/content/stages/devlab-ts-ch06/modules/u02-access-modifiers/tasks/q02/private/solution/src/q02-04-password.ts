// 問4 Password(raw)。raw は private。check(input) で同じなら true。masked() で raw と同じ文字数の "*" を返す
//     例: new Password("abcd").masked() → "****"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// 作った後に値を変えないフィールドには readonly を付けてください。
export class Password {
  constructor(private readonly raw: string) {}

  check(input: string): boolean {
    return input === this.raw;
  }

  masked(): string {
    return "*".repeat(this.raw.length);
  }
}

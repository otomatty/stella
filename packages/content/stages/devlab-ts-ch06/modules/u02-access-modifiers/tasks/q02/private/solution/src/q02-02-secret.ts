// 問2 Secret(value)。value は private。matches(guess) で value と同じなら true
//     例: new Secret("abc").matches("abc") → true
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// 作った後に値を変えないフィールドには readonly を付けてください。
export class Secret {
  constructor(private readonly value: string) {}

  matches(guess: string): boolean {
    return guess === this.value;
  }
}

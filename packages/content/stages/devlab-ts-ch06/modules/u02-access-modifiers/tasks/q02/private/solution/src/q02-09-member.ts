// 問9 Member(name)。name は読み取り専用。ログイン回数は private（初期値 0）。login() で1増やして返す
//     例: new Member("山田").login() → 1
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Member {
  private loginCount = 0;

  constructor(readonly name: string) {}

  login(): number {
    this.loginCount++;
    return this.loginCount;
  }
}

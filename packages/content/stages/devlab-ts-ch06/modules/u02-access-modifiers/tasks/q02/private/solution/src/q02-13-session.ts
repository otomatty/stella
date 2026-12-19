// 問13 Session。トークン（string | null）は private（初期値 null）。login(token) と logout()（何も返さない）。isLoggedIn() でログイン中なら true
//     例: login("t") の後の isLoggedIn() → true
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Session {
  private token: string | null = null;

  login(token: string): void {
    this.token = token;
  }

  logout(): void {
    this.token = null;
  }

  isLoggedIn(): boolean {
    return this.token !== null;
  }

  run(action: () => string): string | undefined {
    return this.isLoggedIn() ? action() : undefined;
  }
}

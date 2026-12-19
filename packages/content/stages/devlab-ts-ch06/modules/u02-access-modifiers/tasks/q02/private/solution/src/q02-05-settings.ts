// 問5 Settings(values: { [key: string]: string })。values は private で読み取り専用。get(key) で値を返す（なければ undefined）
//     例: new Settings({ theme: "dark" }).get("theme") → "dark"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Settings {
  constructor(private readonly values: { [key: string]: string }) {
    this.values = { ...values };
  }

  get(key: string): string | undefined {
    return this.values[key];
  }
}

// 問20 Greeter(greeting)。greet(name) で「greeting、◯◯さん」を返す
//     例: new Greeter("おはよう").greet("山田") → "おはよう、山田さん"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class Greeter {
  greeting: string;

  constructor(greeting: string) {
    this.initial = greeting;
    this.greeting = greeting;
  }

  greet(name: string): string {
    return `${this.greeting}、${name}さん`;
  }

  initial: string;
  sent: string[] = [];
  send(accept: (name: string) => boolean, ...names: string[]): string[] {
    const out: string[] = [];
    for (const raw of names) {
      const name = raw.trim();
      if (name === "" || this.sent.includes(name) || !accept(name)) {
        continue;
      }
      this.sent.push(name);
      out.push(this.greet(name));
    }
    return out;
  }
  recipients(): string[] {
    return [...this.sent];
  }
  reset(): void {
    this.sent = [];
    this.greeting = this.initial;
  }
}

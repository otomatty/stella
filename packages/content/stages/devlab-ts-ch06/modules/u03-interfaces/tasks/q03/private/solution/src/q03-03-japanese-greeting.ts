// 問3 interface Greeting（greet(name: string): string）と、それを実装する class JapaneseGreeting を書く。greet は "こんにちは、◯◯さん"
//     例: new JapaneseGreeting().greet("山田") → "こんにちは、山田さん"
// 型は interface で宣言し、クラスには implements Greeting を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Greeting {
  greet(name: string): string;
}

export class JapaneseGreeting implements Greeting {
  greet(name: string): string {
    return `こんにちは、${name}さん`;
  }
}

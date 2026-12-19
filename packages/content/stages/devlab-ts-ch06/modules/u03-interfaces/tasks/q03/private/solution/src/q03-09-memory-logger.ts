// 問9 interface Logger（log(message: string): void）と、それを実装する class MemoryLogger を書く。MemoryLogger は受け取ったメッセージを lines（文字列の配列）に貯める
//     例: log("a") の後の lines → ["a"]
// 型は interface で宣言し、クラスには implements Logger を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Logger {
  log(message: string): void;
}

export class MemoryLogger implements Logger {
  lines: string[] = [];

  log(message: string): void {
    this.lines.push(message);
  }
}

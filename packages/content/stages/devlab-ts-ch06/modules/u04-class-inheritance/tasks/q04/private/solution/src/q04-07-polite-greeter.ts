// 問7 Greeter の greet(name) は "こんにちは、◯◯さん"。Greeter を継承した PoliteGreeter の greet(name) は、親の結果の後ろに "。よろしくお願いします" を足す（super.greet を使う）
//     例: new PoliteGreeter().greet("山田") → "こんにちは、山田さん。よろしくお願いします"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Greeter {
  greet(name: string): string {
    return `こんにちは、${name}さん`;
  }
}

export class PoliteGreeter extends Greeter {
  override greet(name: string): string {
    return `${super.greet(name)}。よろしくお願いします`;
  }
}

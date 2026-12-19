// 問6 Logger の prefix() は "[LOG]"、format(message) は "prefix() + 半角スペース + message"。Logger を継承した ErrorLogger は prefix() だけを "[ERROR]" に上書きする
//     例: new ErrorLogger().format("失敗") → "[ERROR] 失敗"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Logger {
  prefix(): string {
    return "[LOG]";
  }

  format(message: string): string {
    return `${this.prefix()} ${message}`;
  }
}

export class ErrorLogger extends Logger {
  override prefix(): string {
    return "[ERROR]";
  }
}

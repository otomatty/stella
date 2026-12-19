// 問17 Notifier の send(message) は "通知: message"。Notifier を継承した EmailNotifier(address) の send(message) は "メール(address): message"
//     例: new EmailNotifier("a@example.com").send("完了") → "メール(a@example.com): 完了"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 子クラスの constructor では、最初に super(…) で親の constructor を呼んでください。
export class Notifier {
  send(message: string): string {
    return `通知: ${message}`;
  }
}

export class EmailNotifier extends Notifier {
  constructor(private readonly address: string) {
    super();
  }

  override send(message: string): string {
    return `メール(${this.address}): ${message}`;
  }
}

export function broadcast(
  to: readonly Notifier[],
  text: string,
  onError: (index: number) => void,
): string[] {
  const results: string[] = [];
  for (const [index, target] of to.entries()) {
    try {
      results.push(target.send(text));
    } catch {
      onError(index);
    }
  }
  return results;
}

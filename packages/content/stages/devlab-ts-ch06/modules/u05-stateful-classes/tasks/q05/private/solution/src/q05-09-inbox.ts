// 問9 Inbox。receive(from, text) で受け取る（何も返さない）。unreadCount() で未読の数。read(index) で index 番目（0から）を "from: text" で返して既読にする（範囲外は "メッセージがありません" の Error）
//     例: receive("山田", "こんにちは") → read(0) は "山田: こんにちは"
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class Inbox {
  private messages: { from: string; text: string; read: boolean }[] = [];

  receive(from: string, text: string): void {
    this.messages.push({ from, text, read: false });
  }

  unreadCount(): number {
    return this.messages.filter((m) => !m.read).length;
  }

  read(index: number): string {
    const message = this.messages[index];
    if (message === undefined) {
      throw new Error("メッセージがありません");
    }
    message.read = true;
    return `${message.from}: ${message.text}`;
  }
}

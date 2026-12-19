// 問14 ChatRoom。join(name) と leave(name)（何も返さない）。post(name, text) で投稿する（参加していなければ "参加していません: <name>" の Error。何も返さない）。messages() で "name: text" の配列を返す
//     例: join("山田")、post("山田", "こんにちは") → messages() は ["山田: こんにちは"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
export class ChatRoom {
  private members: string[] = [];
  private written: { name: string; text: string }[] = [];

  join(name: string): void {
    if (!this.members.includes(name)) {
      this.members.push(name);
    }
  }

  leave(name: string): void {
    this.members = this.members.filter((m) => m !== name);
  }

  post(name: string, text: string): void {
    if (!this.members.includes(name)) {
      throw new Error(`参加していません: ${name}`);
    }
    this.written.push({ name, text });
  }

  messages(): string[] {
    return this.written.map((p) => `${p.name}: ${p.text}`);
  }

  postsBy(name: string, accept: (text: string) => boolean): string[] {
    return this.written.filter((p) => p.name === name && accept(p.text)).map((p) => p.text);
  }
}

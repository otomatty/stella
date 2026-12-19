// 問14 Message(text) の format() は text。Message を継承した UrgentMessage の format() は "【至急】" + 親の結果
//     例: new UrgentMessage("集合").format() → "【至急】集合"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 親の format() は super.format() で呼んでください。
export class Message {
  constructor(readonly text: string) {}

  format(): string {
    return this.text;
  }
}

export class UrgentMessage extends Message {
  override format(): string {
    return `【至急】${super.format()}`;
  }
}

export function inbox(items: readonly Message[]): string[] {
  const urgent: string[] = [];
  const rest: string[] = [];
  for (const item of items) {
    if (item instanceof UrgentMessage) {
      urgent.push(item.format());
    } else {
      rest.push(item.format());
    }
  }
  return [...urgent, ...rest];
}

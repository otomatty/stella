// 問18 Ticket(id)。id は読み取り専用。使ったかどうかは private（初期値 false）。use() で使う（使用済みなら "使用済みです" の Error。何も返さない）。isUsed()（使用済みなら true）
//     例: use() を2回 → 2回目で Error
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Ticket {
  private used = false;

  constructor(readonly id: number) {}

  use(): void {
    if (this.used) {
      throw new Error("使用済みです");
    }
    this.used = true;
  }

  isUsed(): boolean {
    return this.used;
  }

  private guests: string[] = [];
  enter(...guests: string[]): string[] {
    if (this.isUsed()) {
      return [];
    }
    for (const s of guests) {
      const name = s.trim();
      if (name !== "" && !this.guests.includes(name)) {
        this.guests.push(name);
      }
    }
    if (this.guests.length > 0) {
      this.use();
    }
    return this.names();
  }
  names(): string[] {
    return [...this.guests];
  }
}

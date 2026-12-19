// 問20 動物 Animal(name) の name を protected にし、それを継承した PetDog の speak() で "ポチ: ワン" を返す。protected は、そのクラスと継承したクラスの中からだけ使える
//     例: new PetDog("ポチ").speak() → "ポチ: ワン"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 作った後に値を変えないフィールドには readonly を付けてください。
export class Animal {
  constructor(protected readonly name: string) {}
}

export class PetDog extends Animal {
  speak(): string {
    return `${this.name}: ワン`;
  }

  private replies: string[] = [];
  respond(allow: (caller: string) => boolean, ...callers: string[]): string[] {
    const out: string[] = [];
    for (const raw of callers) {
      const caller = raw.trim();
      if (caller !== "" && allow(caller)) {
        out.push(`${caller} → ${this.speak()}`);
      }
    }
    this.replies.push(...out);
    return out;
  }
  history(): string[] {
    return [...this.replies];
  }
}

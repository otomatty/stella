// 問1 Animal(name) の speak() は "…"。Animal を継承した Dog の speak() は "ポチ: ワン" を返す（name を使う）
//     例: new Dog("ポチ").speak() → "ポチ: ワン"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class Animal {
  constructor(readonly name: string) {}

  speak(): string {
    return "…";
  }
}

export class Dog extends Animal {
  override speak(): string {
    return `${this.name}: ワン`;
  }
}

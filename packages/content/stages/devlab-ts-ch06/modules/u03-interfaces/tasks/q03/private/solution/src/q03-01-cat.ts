// 問1 interface Named（name: string）と、それを実装する class Cat(name) を書く。Cat の meow() は "ミケ: ニャー" を返す
//     例: new Cat("ミケ").meow() → "ミケ: ニャー"
// 型は interface で宣言し、クラスには implements Named を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Named {
  name: string;
}

export class Cat implements Named {
  constructor(public name: string) {}

  meow(): string {
    return `${this.name}: ニャー`;
  }
}

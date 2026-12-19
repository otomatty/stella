// 問5 Person(name, age)。greet() で「こんにちは、山田です（30歳）」を返す
//     例: new Person("山田", 30).greet() → "こんにちは、山田です（30歳）"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `こんにちは、${this.name}です（${this.age}歳）`;
  }
}

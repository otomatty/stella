// 問1 Account(id)。id は読み取り専用
//     例: new Account("A-1").id → "A-1"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class Account {
  constructor(readonly id: string) {}
}
